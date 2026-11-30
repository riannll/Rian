import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ReviewProgress } from './spacedRepetition';
import { parseReviewProgress, validateReviewProgress } from './reviewValidation';

const PROGRESS_KEY = '@rian:review_progress';
// Serializa gravações para evitar que uma gravação antiga termine após uma nova.
let pending: Promise<void> = Promise.resolve();
function enqueue(operation: () => Promise<void>): Promise<void> {
  const next = pending.then(operation);
  pending = next.catch(() => {});
  return next;
}
export async function saveProgress(progress: ReviewProgress[]): Promise<void> {
  const json = JSON.stringify(validateReviewProgress(progress));
  return enqueue(() => AsyncStorage.setItem(PROGRESS_KEY, json));
}
export async function loadProgress(): Promise<ReviewProgress[]> {
  await pending;
  const json = await AsyncStorage.getItem(PROGRESS_KEY);
  return json === null ? [] : parseReviewProgress(json);
}
export async function clearProgress(): Promise<void> {
  return enqueue(() => AsyncStorage.removeItem(PROGRESS_KEY));
}
