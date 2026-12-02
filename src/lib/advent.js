/**
 * Reglas compartidas (cliente y servidor) para el desbloqueo progresivo del calendario.
 * Para activar un día N:
 * 1. Debe haber llegado el día N de diciembre (o año posterior a 2026).
 * 2. Todos los días anteriores (1 .. N-1) deben haber sido respondidos.
 */

export const ADVENT_YEAR = 2026;
export const TOTAL_DAYS = 24;

export function isDateUnlockedForDay(dayNum, now = new Date()) {
  const year = now.getFullYear();
  const month = now.getMonth(); // 11 = Diciembre (0-indexed)
  const date = now.getDate();

  if (year > ADVENT_YEAR) return true;
  if (year < ADVENT_YEAR) return false;
  return month === 11 && date >= dayNum;
}

export function getFirstMissingPreviousDay(dayNum, answeredDays = []) {
  const answeredSet = new Set(answeredDays.map(Number));
  for (let d = 1; d < dayNum; d++) {
    if (!answeredSet.has(d)) {
      return d;
    }
  }
  return null;
}

export function getDayUnlockState(dayNum, answeredDays = [], openedDays = [], now = new Date(), demoMode = false) {
  const dateUnlocked = demoMode || isDateUnlockedForDay(dayNum, now);
  const firstMissingDay = demoMode ? null : getFirstMissingPreviousDay(dayNum, answeredDays);
  const prevAnswered = firstMissingDay === null;
  const isAnswered = answeredDays.includes(dayNum);
  const isOpened = isAnswered || openedDays.includes(dayNum);
  const isUnlocked = demoMode || (dateUnlocked && prevAnswered);

  let lockReason = 'unlocked';
  if (!isUnlocked) {
    lockReason = !dateUnlocked ? 'date' : 'previous_question';
  }

  return {
    dayNum,
    dateUnlocked,
    prevAnswered,
    firstMissingDay,
    isAnswered,
    isOpened,
    isUnlocked,
    lockReason,
  };
}
