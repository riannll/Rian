import { buildReviewQueue, getPrioritizedVocabulary } from '../src/services/reviewQueue';
import type { ReviewProgress } from '../src/services/spacedRepetition';
import type { VocabularyItem } from '../src/types/vocabulary';

const now = 1_800_000_000_000;
const word = (id: string): VocabularyItem => ({ id, english: id, portuguese: id, pronunciation: '', example: '', translation: '' });
const progress = (id: string, hard = false): ReviewProgress => ({ vocabularyId: id, level: hard ? 0 : 6, correctAnswers: hard ? 0 : 10, wrongAnswers: hard ? 10 : 0, nextReview: now });
const vocabulary = [word('easy'), word('hard'), word('future'), word('unseen')];
const records = [progress('easy'), progress('hard', true), {...progress('future', true), nextReview: now+1}, progress('unknown', true)];
const snapshot = JSON.stringify([vocabulary, records]);
const queue = buildReviewQueue(vocabulary, records, now);
const many = Array.from({length: 15}, (_, i) => word(`word-${i}`));
const manyProgress = many.map(w => progress(w.id));
const tests: [string, boolean][] = [
  ['Maior prioridade primeiro', queue.join(',') === 'hard,easy'],
  ['Revisao futura excluida', !queue.includes('future')],
  ['Palavra sem progresso excluida', !queue.includes('unseen')],
  ['ID desconhecido excluido', !queue.includes('unknown')],
  ['Sem duplicacao de IDs', buildReviewQueue(vocabulary, [...records, progress('hard', true)], now).length === 2],
  ['Limite de dez por sessao', buildReviewQueue(many, manyProgress, now).length === 10],
  ['Total de pendencias preservado', getPrioritizedVocabulary(many, manyProgress, now).length === 15],
  ['Fila vazia', buildReviewQueue(vocabulary, [], now).length === 0],
  ['Entrada preservada', JSON.stringify([vocabulary, records]) === snapshot],
  ['Vencimento posterior incluido', buildReviewQueue(vocabulary, records, now+1).includes('future')],
];
let passed = 0;
for (const [name, ok] of tests) {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${name}`);
  if (ok) passed++;
}
console.log(`Resultado: ${passed}/${tests.length} testes aprovados.`);
if (passed !== tests.length) throw new Error('Falha nos testes da fila de revisao.');
