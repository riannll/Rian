import { useState } from 'react';
import type { VocabularyItem } from '../types/vocabulary';
import type { ReviewProgress } from '../services/spacedRepetition';
import { buildReviewQueue, getPrioritizedVocabulary } from '../services/reviewQueue';

interface ReviewSessionOptions {
  vocabulary: VocabularyItem[];
  dueReviews: ReviewProgress[];
  isLoaded: boolean;
  registerAnswer: (vocabularyId: string, isCorrect: boolean) => void;
}

export function useReviewSession({
  vocabulary,
  dueReviews,
  isLoaded,
  registerAnswer,
}: ReviewSessionOptions) {
  const [reviewQueue, setReviewQueue] = useState<string[]>([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);

  const dueVocabulary = getPrioritizedVocabulary(vocabulary, dueReviews);

  const currentReviewWord = vocabulary.find(
    word => word.id === reviewQueue[reviewIndex]
  );

  function startSession(): boolean {
    if (!isLoaded) return false;
    const queue = buildReviewQueue(vocabulary, dueReviews);
    if (queue.length === 0) return false;

    setReviewQueue(queue);
    setReviewIndex(0);
    setShowTranslation(false);
    return true;
  }

  function revealTranslation() {
    if (currentReviewWord) setShowTranslation(true);
  }

  // Retorna true somente quando a última resposta é registrada.
  function answerSession(isCorrect: boolean): boolean {
    if (!isLoaded || !currentReviewWord || !showTranslation) {
      return false;
    }

    registerAnswer(currentReviewWord.id, isCorrect);
    setShowTranslation(false);

    if (reviewIndex < reviewQueue.length - 1) {
      setReviewIndex(previous => previous + 1);
      return false;
    }

    setReviewQueue([]);
    setReviewIndex(0);
    return true;
  }

  return {
    dueVocabulary,
    currentReviewWord,
    reviewIndex,
    reviewTotal: reviewQueue.length,
    showTranslation,
    startSession,
    revealTranslation,
    answerSession,
  };
}
