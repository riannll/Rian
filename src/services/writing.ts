import type { VocabularyItem } from '../types/vocabulary';

export type WritingQuestion = { id: string; prompt: string; answer: string };

export function normalizeAnswer(text: string): string {
  return text.normalize('NFC').toLowerCase().replace(/[‘’]/g, "'")
    .trim().replace(/\s+/g, ' ').replace(/\s*[.!?]+$/, '').trim();
}

export function isWritingCorrect(input: string, answer: string): boolean {
  return normalizeAnswer(input).length > 0 && normalizeAnswer(input) === normalizeAnswer(answer);
}

export function createWritingQuestions(words: VocabularyItem[]): WritingQuestion[] {
  const items: WritingQuestion[] = [];
  const seen = new Set<string>();
  for (const word of words) {
    const prompt = normalizeAnswer(word.portuguese);
    if (!prompt || !normalizeAnswer(word.english) || seen.has(prompt)) continue;
    seen.add(prompt);
    items.push({ id: word.id, prompt: word.portuguese, answer: word.english });
  }
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items.slice(0, 5);
}
