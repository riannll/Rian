
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { ReviewProgress } from './spacedRepetition';

// Chave de armazenamento
const PROGRESS_KEY = '@rian:review_progress';

// Salvar o progresso
export async function saveProgress(
  progress: ReviewProgress[]
): Promise<void> {
  const json = JSON.stringify(progress);

  await AsyncStorage.setItem(PROGRESS_KEY, json);
}

// Carregar o progresso
export async function loadProgress(): Promise<ReviewProgress[]> {
  const json = await AsyncStorage.getItem(PROGRESS_KEY);

  if (json === null) {
    return [];
  }

  return JSON.parse(json);
}

// Apagar o progresso
export async function clearProgress(): Promise<void> {
  await AsyncStorage.removeItem(PROGRESS_KEY);
}
