import crypto from 'node:crypto';

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Crea utilidades de autenticación HMAC-SHA256 con cookie HttpOnly
 * parametrizadas por nombre de cookie, secreto y sensibilidad a mayúsculas.
 */
export function createSessionAuth({ cookieName, tokenPurpose, getExpectedSecret, caseInsensitive = false }) {
  function computeToken(secret = getExpectedSecret()) {
    return crypto
      .createHmac('sha256', secret)
      .update(tokenPurpose)
      .digest('hex');
  }

  function verifySecret(candidate) {
    if (typeof candidate !== 'string' || !candidate) return false;
    const cleaned = caseInsensitive ? candidate.trim().toLowerCase() : candidate.trim();
    const expected = caseInsensitive ? getExpectedSecret().toLowerCase() : getExpectedSecret();
    return safeEqual(cleaned, expected);
  }

  function isCookieAuthenticated(cookies) {
    const token = cookies?.get(cookieName)?.value;
    if (!token) return false;
    return safeEqual(token, computeToken());
  }

  return {
    cookieName,
    computeToken,
    verifySecret,
    isCookieAuthenticated,
  };
}
