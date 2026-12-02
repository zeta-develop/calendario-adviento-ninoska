import { createSessionAuth } from './sessionAuth.js';

export const DEMO_COOKIE_NAME = 'advent_demo_session';

export function getExpectedDemoPassword() {
  return import.meta.env.DEMO_PASSWORD || process.env.DEMO_PASSWORD || 'llavemaestra';
}

const demoSession = createSessionAuth({
  cookieName: DEMO_COOKIE_NAME,
  tokenPurpose: 'advent-demo-session-v1',
  getExpectedSecret: getExpectedDemoPassword,
  caseInsensitive: true,
});

export const computeDemoToken = demoSession.computeToken;
export const verifyDemoPassword = demoSession.verifySecret;
export const isDemoAuthenticated = demoSession.isCookieAuthenticated;
