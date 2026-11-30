import type { ReviewProgress } from './spacedRepetition';
import type { MasteryLevel, ReviewMetrics } from '../types/review';

const DAY_MS = 24 * 60 * 60 * 1000;
const LABELS = ['Aprendendo', 'Iniciando', 'Reconhecendo', 'Memorizando', 'Consolidando', 'Avançando', 'Dominada'] as const;

export function getReviewMetrics(
  progress: ReviewProgress,
  now = Date.now(),
): ReviewMetrics {
  const level = Math.min(6, Math.max(0, Math.trunc(progress.level))) as MasteryLevel;
  const total = progress.correctAnswers + progress.wrongAnswers;
  const errorRate = total > 0 ? progress.wrongAnswers / total : 0;
  const overdueDays = Math.max(0, (now - progress.nextReview) / DAY_MS);
  const priority = Math.round(
    40 * errorRate +
    30 * Math.min(overdueDays / 7, 1) +
    20 * (1 - level / 6) +
    10 * Math.min(progress.wrongAnswers / 10, 1),
  );

  return {
    level,
    masteryLabel: total === 0 ? 'Sem respostas registradas' : LABELS[level],
    accuracy: total > 0 ? Math.round(100 * progress.correctAnswers / total) : null,
    overdueDays,
    priority,
    isDue: now >= progress.nextReview,
  };
}

export function rankDueReviews(
  progress: readonly ReviewProgress[],
  now = Date.now(),
): ReviewProgress[] {
  return progress
    .map(item => ({ item, metrics: getReviewMetrics(item, now) }))
    .filter(entry => entry.metrics.isDue)
    .sort((a, b) =>
      b.metrics.priority - a.metrics.priority ||
      a.item.nextReview - b.item.nextReview ||
      (a.item.vocabularyId < b.item.vocabularyId ? -1 : a.item.vocabularyId > b.item.vocabularyId ? 1 : 0),
    )
    .map(entry => entry.item);
}
