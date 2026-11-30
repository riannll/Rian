
import { useState, useEffect } from 'react';
import { AppState } from 'react-native';

import {
  createProgress,
  updateProgress,
  isReviewDue,
} from '../services/spacedRepetition';

import type {
  ReviewProgress,
} from '../services/spacedRepetition';

import {
  loadProgress,
  saveProgress,
} from '../services/storage';

export function useReviewProgress() {

  const [reviewProgress, setReviewProgress] =
    useState<ReviewProgress[]>([]);

  const [isLoaded, setIsLoaded] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  // Atualizar vencimentos mesmo sem interacao do aluno.
  const [, setClock] = useState(0);

  useEffect(() => {
    const refresh = () => setClock(value => value + 1);
    const timer = setInterval(refresh, 30_000);
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') refresh();
    });
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);

  // Carregar o progresso armazenado
  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const savedProgress = await loadProgress();

        if (active) {
          setReviewProgress(savedProgress);
          setIsLoaded(true);
        }
      } catch (error) {
        if (active) {
          setError('Não foi possível carregar o progresso.');
        }

        console.error(error);
      }
    }

    initialize();

    return () => {
      active = false;
    };
  }, []);

  // Salvar automaticamente
  useEffect(() => {
    if (!isLoaded) return;

    saveProgress(reviewProgress).catch(error => {
      setError('Não foi possível salvar o progresso.');
      console.error(error);
    });
  }, [reviewProgress, isLoaded]);

  // Registrar uma resposta
  function registerAnswer(
    vocabularyId: string,
    isCorrect: boolean
  ) {
    if (!isLoaded) return;

    setReviewProgress(previous => {

      const existingProgress = previous.find(
        item => item.vocabularyId === vocabularyId
      );

      const progress = existingProgress ??
        createProgress(vocabularyId);

      const updatedProgress = updateProgress(
        progress,
        isCorrect
      );

      return [
        ...previous.filter(
          item => item.vocabularyId !== vocabularyId
        ),
        updatedProgress,
      ];
    });
  }

  // Identificar revisões pendentes
  const dueReviews = reviewProgress.filter(
    item => isReviewDue(item)
  );

  // Disponibilizar informações e funções
  return {
    reviewProgress,
    isLoaded,
    error,
    dueReviews,
    registerAnswer,
  };
}
