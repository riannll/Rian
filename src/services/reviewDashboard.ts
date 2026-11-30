import { getReviewMetrics } from './adaptiveReview';
import { getPrioritizedVocabulary } from './reviewQueue';
import type { ReviewProgress } from './spacedRepetition';
import type { VocabularyItem } from '../types/vocabulary';

export function getReviewDashboard(
  vocabulary: readonly VocabularyItem[],
  progress: readonly ReviewProgress[],
  now = Date.now(),
) {
  const words = new Map(vocabulary.map(word => [word.id, word]));
  const records = new Map(progress.map(record => [record.vocabularyId, record]));
  const entries = Array.from(words.values()).flatMap(word => {
    const record = records.get(word.id);
    if (!record) return [];
    return [{ word, record, metrics: getReviewMetrics(record, now) }];
  });
  const studied = entries.filter(e => e.record.correctAnswers + e.record.wrongAnswers > 0);
  const mastered = studied.filter(e => e.metrics.level === 6).length;
  // Heurística: pelo menos dois erros e taxa de erros de 40% ou mais.
  const difficult = studied.filter(({ record }) =>
    record.wrongAnswers >= 2 &&
    record.wrongAnswers / (record.correctAnswers + record.wrongAnswers) >= 0.4,
  );
  const due = getPrioritizedVocabulary(Array.from(words.values()), entries.map(e => e.record), now);
  const byId = new Map(entries.map(e => [e.word.id, e]));
  const correct = studied.reduce((sum, e) => sum + e.record.correctAnswers, 0);
  const wrong = studied.reduce((sum, e) => sum + e.record.wrongAnswers, 0);
  const future = entries.filter(e => e.record.nextReview > now).map(e => e.record.nextReview);
  return {
    total: words.size,
    studied: studied.length,
    mastered,
    learning: studied.length - mastered,
    unstudied: words.size - studied.length,
    difficult: difficult.length,
    accuracy: correct + wrong ? Math.round(100 * correct / (correct + wrong)) : null,
    dueCount: due.length,
    priorities: due.flatMap(word => { const entry = byId.get(word.id); return entry ? [entry] : []; }),
    nextReview: future.length ? Math.min(...future) : null,
  };
}
