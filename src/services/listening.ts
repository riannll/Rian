import type { VocabularyItem } from '../types/vocabulary';
export type ListeningQuestion = { id: string; answer: string; options: string[]; translation: string };
function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export function createListeningQuestions(words: readonly VocabularyItem[]): ListeningQuestion[] {
  const unique = words.filter((word, i) => words.findIndex(w => w.english.trim().toLowerCase() === word.english.trim().toLowerCase()) === i);
  if (unique.length < 3) return [];
  return shuffle(unique).slice(0, 5).map(word => ({
    id: word.id, answer: word.english, translation: word.portuguese,
    options: shuffle([word.english, ...shuffle(unique.filter(w => w !== word)).slice(0, 2).map(w => w.english)]),
  }));
}
