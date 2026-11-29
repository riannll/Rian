export interface StreakData {
  lastDay: string | null;
  current: number;
  best: number;
}

export const emptyStreak: StreakData = { lastDay: null, current: 0, best: 0 };

export function localDay(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// Compare calendar days rather than elapsed 24-hour periods (DST safe).
function dayNumber(day: string): number {
  return Date.parse(`${day}T00:00:00Z`) / 86400000;
}

export function recordDay(previous: StreakData, today: string): StreakData {
  if (previous.lastDay === today) return previous;
  const difference = previous.lastDay === null ? Infinity : dayNumber(today) - dayNumber(previous.lastDay);
  // Do not award another day if the device clock moves backwards.
  if (difference < 0) return previous;
  const current = difference === 1 ? previous.current + 1 : 1;
  return { lastDay: today, current, best: Math.max(previous.best, current) };
}

export function visibleStreak(data: StreakData, today: string): number {
  if (!data.lastDay) return 0;
  const difference = dayNumber(today) - dayNumber(data.lastDay);
  return difference === 0 || difference === 1 ? data.current : 0;
}

export function parseStreak(raw: string | null): StreakData {
  if (raw === null) return { ...emptyStreak };
  const value = JSON.parse(raw) as StreakData;
  if (!value || !Number.isSafeInteger(value.current) || !Number.isSafeInteger(value.best) || value.current < 0 || value.best < value.current) throw new Error('Invalid streak');
  if (value.lastDay === null) {
    if (value.current !== 0 || value.best !== 0) throw new Error('Invalid streak');
  } else if (typeof value.lastDay !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value.lastDay) || !Number.isFinite(dayNumber(value.lastDay)) || new Date(dayNumber(value.lastDay) * 86400000).toISOString().slice(0, 10) !== value.lastDay || value.current < 1) {
    throw new Error('Invalid date');
  }
  return value;
}
