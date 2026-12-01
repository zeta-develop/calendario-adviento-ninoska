import crypto from 'node:crypto';

export const ADMIN_COOKIE_NAME = 'advent_admin_session';

export function getExpectedAdminPassword() {
  return import.meta.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'ninoska_navidad';
}

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function computeSessionToken(password = getExpectedAdminPassword()) {
  return crypto
    .createHmac('sha256', password)
    .update('advent-admin-session-v1')
    .digest('hex');
}

export function verifyAdminPassword(candidate) {
  if (typeof candidate !== 'string' || !candidate) return false;
  return safeEqual(candidate.trim(), getExpectedAdminPassword());
}

export function isAdminAuthenticated(cookies) {
  const token = cookies?.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return safeEqual(token, computeSessionToken());
}

export function isAdminAuthorizedRequest({ request, cookies }) {
  if (isAdminAuthenticated(cookies)) return true;
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const bearer = authHeader.slice(7).trim();
  return verifyAdminPassword(bearer);
}
