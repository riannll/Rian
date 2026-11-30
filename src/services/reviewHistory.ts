import type { ReviewProgress } from './spacedRepetition';

export interface DailyReview {
  date: string;
  correct: number;
  wrong: number;
}

export function localDateKey(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function recordDailyAnswer(history: readonly DailyReview[], correct: boolean, now: number): DailyReview[] {
  const date = localDateKey(now);
  const previous = history.find(day => day.date === date);
  return [...history.filter(day => day.date !== date), {
    date, correct: (previous?.correct ?? 0) + (correct ? 1 : 0),
    wrong: (previous?.wrong ?? 0) + (correct ? 0 : 1),
  }].sort((a, b) => a.date.localeCompare(b.date));
}

export function getWeeklyHistory(progress: readonly ReviewProgress[], now = Date.now()) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (6 - index));
    return { date: localDateKey(d.getTime()), correct: 0, wrong: 0 };
  });
  const byDate = new Map(days.map(day => [day.date, day]));
  for (const record of progress) {
    for (const day of record.dailyHistory ?? []) {
      const target = byDate.get(day.date);
      if (target) { target.correct += day.correct; target.wrong += day.wrong; }
    }
  }
  const correct = days.reduce((sum, day) => sum + day.correct, 0);
  const wrong = days.reduce((sum, day) => sum + day.wrong, 0);
  return { days, correct, wrong, total: correct + wrong,
    accuracy: correct + wrong ? Math.round(100 * correct / (correct + wrong)) : null };
}
