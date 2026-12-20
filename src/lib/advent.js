/**
 * Reglas compartidas (cliente y servidor) para el desbloqueo progresivo del calendario.
 * Para activar un día N:
 * 1. Debe haber llegado el día N de diciembre (o año posterior a 2026).
 * 2. Todos los días anteriores (1 .. N-1) deben haber sido respondidos.
 */

export const ADVENT_YEAR = 2026;
export const TOTAL_DAYS = 24;
export const BLOCKED_DAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

export function isDayBlocked(dayNum) {
  return BLOCKED_DAYS.includes(Number(dayNum));
}

export function isDateUnlockedForDay(dayNum, now = new Date()) {
  if (isDayBlocked(dayNum)) return false;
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
  const isBlocked = !demoMode && isDayBlocked(dayNum);
  const dateUnlocked = demoMode || (!isBlocked && isDateUnlockedForDay(dayNum, now));
  const firstMissingDay = demoMode ? null : getFirstMissingPreviousDay(dayNum, answeredDays);
  const prevAnswered = firstMissingDay === null;
  const isAnswered = answeredDays.includes(dayNum);
  const isOpened = isAnswered || openedDays.includes(dayNum);
  const isUnlocked = demoMode || (!isBlocked && dateUnlocked && prevAnswered);

  let lockReason = 'unlocked';
  if (isBlocked) {
    lockReason = 'blocked';
  } else if (!isUnlocked) {
    lockReason = !dateUnlocked ? 'date' : 'previous_question';
  }

  return {
    dayNum,
    isBlocked,
    dateUnlocked,
    prevAnswered,
    firstMissingDay,
    isAnswered,
    isOpened,
    isUnlocked,
    lockReason,
  };
}

export function isPlausiblyUnlockedOnEarth(dayNum) {
  // UTC+14 es la zona horaria más adelantada del mundo; evita falsos rechazos por desfase horario
  // mientras impide registrar respuestas de días futuros antes de que comience ese día en cualquier lugar.
  const maxEarthNow = new Date(Date.now() + 14 * 60 * 60 * 1000);
  const year = maxEarthNow.getUTCFullYear();
  const month = maxEarthNow.getUTCMonth();
  const date = maxEarthNow.getUTCDate();

  if (year > ADVENT_YEAR) return true;
  if (year < ADVENT_YEAR) return false;
  return month === 11 && date >= dayNum;
}
