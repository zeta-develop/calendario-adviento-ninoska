/**
 * Reglas compartidas (cliente y servidor) del calendario.
 * Restricciones desactivadas: todos los 24 días están visibles y abiertos.
 * Solo el panel /admin mantiene su propia autenticación.
 */

export const ADVENT_YEAR = 2026;
export const TOTAL_DAYS = 24;
export const BLOCKED_DAYS = [];

export function isDayBlocked(_dayNum) {
  return false;
}

export function isDateUnlockedForDay(_dayNum, _now = new Date()) {
  return true;
}

export function getFirstMissingPreviousDay(_dayNum, _answeredDays = []) {
  return null;
}

export function getDayUnlockState(dayNum, answeredDays = [], openedDays = [], _now = new Date(), _demoMode = false) {
  const isAnswered = answeredDays.includes(dayNum);
  const isOpened = isAnswered || openedDays.includes(dayNum);

  return {
    dayNum,
    isBlocked: false,
    dateUnlocked: true,
    prevAnswered: true,
    firstMissingDay: null,
    isAnswered,
    isOpened,
    isUnlocked: true,
    lockReason: 'unlocked',
  };
}

export function isPlausiblyUnlockedOnEarth(_dayNum) {
  return true;
}
