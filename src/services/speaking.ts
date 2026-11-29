
import type {
  SpeakingResult,
  SpeakingStatus,
} from '../types/speaking';

export const SPEAKING_XP = 10;

export const SPEAKING_ALMOST_THRESHOLD = 70;

const contractions: Record<string, string> = {
  "i'm": 'i am',
  "you're": 'you are',
  "we're": 'we are',
  "they're": 'they are',
  "he's": 'he is',
  "she's": 'she is',
  "it's": 'it is',
  "don't": 'do not',
  "doesn't": 'does not',
  "didn't": 'did not',
  "can't": 'can not',
  'cannot': 'can not',
  "won't": 'will not',
  "isn't": 'is not',
  "aren't": 'are not',
  "i'll": 'i will',
  "you'll": 'you will',
  "we'll": 'we will',
  "they'll": 'they will',
};

export function normalizeSpeech(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^\p{L}\p{N}\s']/gu, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => contractions[word] ?? word)
    .join(' ')
    .replace(/'/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  if (!text) {
    return [];
  }

  return text.split(' ');
}

export function calculateWordDistance(
  expected: string[],
  recognized: string[],
): number {
  const rows = expected.length + 1;
  const columns = recognized.length + 1;

  const matrix: number[][] = Array.from(
    { length: rows },
    () => Array(columns).fill(0),
  );

  for (let i = 0; i < rows; i++) {
    matrix[i][0] = i;
  }

  for (let j = 0; j < columns; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < columns; j++) {
      const cost =
        expected[i - 1] === recognized[j - 1]
          ? 0
          : 1;

      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost,
      );
    }
  }

  return matrix[rows - 1][columns - 1];
}

export function evaluateSpeech(
  expected: string,
  transcript: string,
): SpeakingResult {
  const normalizedExpected =
    normalizeSpeech(expected);

  const normalizedTranscript =
    normalizeSpeech(transcript);

  if (!normalizedExpected) {
    throw new Error(
      'A frase esperada não pode estar vazia.',
    );
  }

  const expectedWords = tokenize(
    normalizedExpected,
  );

  const recognizedWords = tokenize(
    normalizedTranscript,
  );

  const distance = calculateWordDistance(
    expectedWords,
    recognizedWords,
  );

  const maxLength = Math.max(
    expectedWords.length,
    recognizedWords.length,
  );

  const similarity = Math.round(
    (1 - distance / maxLength) * 100,
  );

  const isCorrect =
    normalizedExpected === normalizedTranscript;

  let status: SpeakingStatus;
  let feedback: string;

  if (!normalizedTranscript) {
    status = 'no-speech';

    feedback =
      'Não conseguimos reconhecer sua fala. Tente novamente.';
  } else if (isCorrect) {
    status = 'correct';

    feedback =
      'Muito bem! Você acertou a frase.';
  } else if (
    similarity >= SPEAKING_ALMOST_THRESHOLD
  ) {
    status = 'almost';

    feedback =
      'Quase lá! Ouça a frase e tente novamente.';
  } else {
    status = 'incorrect';

    feedback =
      'Continue praticando! Ouça a frase e tente repetir.';
  }

  return {
    expected,
    transcript,
    normalizedExpected,
    normalizedTranscript,
    distance,
    similarity,
    isCorrect,
    status,
    feedback,
  };
}
