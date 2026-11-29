
export type SpeakingStatus =
  | 'correct'
  | 'almost'
  | 'incorrect'
  | 'no-speech';

export interface SpeakingExercise {
  id: string;
  english: string;
  portuguese: string;
}

export interface SpeakingResult {
  expected: string;
  transcript: string;
  normalizedExpected: string;
  normalizedTranscript: string;
  distance: number;
  similarity: number;
  isCorrect: boolean;
  status: SpeakingStatus;
  feedback: string;
}
