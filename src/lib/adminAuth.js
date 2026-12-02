import { createSessionAuth } from './sessionAuth.js';

export const ADMIN_COOKIE_NAME = 'advent_admin_session';

export function getExpectedAdminPassword() {
  return import.meta.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'ninoska_navidad';
}

const adminSession = createSessionAuth({
  cookieName: ADMIN_COOKIE_NAME,
  tokenPurpose: 'advent-admin-session-v1',
  getExpectedSecret: getExpectedAdminPassword,
  caseInsensitive: false,
});

export const computeSessionToken = adminSession.computeToken;
export const verifyAdminPassword = adminSession.verifySecret;
export const isAdminAuthenticated = adminSession.isCookieAuthenticated;

export function isAdminAuthorizedRequest({ request, cookies }) {
  if (isAdminAuthenticated(cookies)) return true;
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const bearer = authHeader.slice(7).trim();
  return verifyAdminPassword(bearer);
}
