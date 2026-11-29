
// Intervalos de revisão em dias
const REVIEW_INTERVALS = [1, 3, 7, 15, 30, 60];

// Estrutura do progresso de uma expressão
export interface ReviewProgress {
  vocabularyId: string;
  level: number;
  correctAnswers: number;
  wrongAnswers: number;
  nextReview: number;
}

// Criar o progresso inicial
export function createProgress(
  vocabularyId: string
): ReviewProgress {
  return {
    vocabularyId: vocabularyId,
    level: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    nextReview: Date.now(),
  };
}

// Atualizar o progresso após uma resposta
export function updateProgress(
  progress: ReviewProgress,
  isCorrect: boolean
): ReviewProgress {
  const now = Date.now();

  if (isCorrect) {
    const nextLevel = Math.min(
      progress.level + 1,
      REVIEW_INTERVALS.length
    );

    const interval = REVIEW_INTERVALS[nextLevel - 1];

    return {
      ...progress,
      level: nextLevel,
      correctAnswers: progress.correctAnswers + 1,
      nextReview: now + interval * 24 * 60 * 60 * 1000,
    };
  }

  return {
    ...progress,
    level: 0,
    wrongAnswers: progress.wrongAnswers + 1,
    nextReview: now + 10 * 60 * 1000,
  };
}

// Verificar se chegou o momento de revisar
export function isReviewDue(
  progress: ReviewProgress
): boolean {
  return Date.now() >= progress.nextReview;
}
