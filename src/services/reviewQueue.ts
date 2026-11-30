import { rankDueReviews } from './adaptiveReview';
import type { ReviewProgress } from './spacedRepetition';
import type { VocabularyItem } from '../types/vocabulary';

export const REVIEW_SESSION_LIMIT = 10;

export function getPrioritizedVocabulary(
  vocabulary: readonly VocabularyItem[],
  progress: readonly ReviewProgress[],
  now = Date.now(),
): VocabularyItem[] {
  const byId = new Map(vocabulary.map(word => [word.id, word]));
  const seen = new Set<string>();
  const result: VocabularyItem[] = [];
  for (const item of rankDueReviews(progress, now)) {
    const word = byId.get(item.vocabularyId);
    if (!word || seen.has(word.id)) continue;
    seen.add(word.id);
    result.push(word);
  }
  return result;
}

export function buildReviewQueue(
  vocabulary: readonly VocabularyItem[],
  progress: readonly ReviewProgress[],
  now = Date.now(),
): string[] {
  return getPrioritizedVocabulary(vocabulary, progress, now)
    .slice(0, REVIEW_SESSION_LIMIT)
    .map(word => word.id);
}
