import { getReviewMetrics, rankDueReviews } from '../src/services/adaptiveReview';
import type { ReviewProgress } from '../src/services/spacedRepetition';

const now = 1_800_000_000_000;
const day = 86_400_000;
const base: ReviewProgress = { vocabularyId: 'base', level: 2, correctAnswers: 4, wrongAnswers: 6, nextReview: now - 3 * day };
const metrics = getReviewMetrics(base, now);
const hard = { ...base, vocabularyId: 'hard', level: 0, correctAnswers: 0, wrongAnswers: 10, nextReview: now - 7 * day };
const easy = { ...base, vocabularyId: 'easy', level: 6, correctAnswers: 10, wrongAnswers: 0, nextReview: now };
const future = { ...hard, vocabularyId: 'future', nextReview: now + 1 };
const empty = { ...base, level: 0, correctAnswers: 0, wrongAnswers: 0 };
const input = [easy, future, hard, base];
const snapshot = JSON.stringify(input);
const ranked = rankDueReviews(input, now);
const tests: [string, boolean][] = [
  ['Prioridade do exemplo: 56', metrics.priority === 56],
  ['Taxa de acertos: 40%', metrics.accuracy === 40],
  ['Atraso de tres dias', metrics.overdueDays === 3],
  ['Prioridade maxima', getReviewMetrics(hard, now).priority === 100],
  ['Prioridade minima', getReviewMetrics(easy, now).priority === 0],
  ['Sem historico: taxa nula', getReviewMetrics(empty, now).accuracy === null],
  ['Vencimento exato incluido', getReviewMetrics(easy, now).isDue],
  ['Revisao futura excluida', !ranked.some(x => x.vocabularyId === 'future')],
  ['Ordem decrescente', ranked.map(x => x.vocabularyId).join(',') === 'hard,base,easy'],
  ['Entrada preservada', JSON.stringify(input) === snapshot],
  ['Fila vazia', rankDueReviews([], now).length === 0],
  ['Desempate por ID', rankDueReviews([{...easy, vocabularyId: 'z'}, {...easy, vocabularyId: 'a'}], now)[0].vocabularyId === 'a'],
];
let passed = 0;
for (const [name, ok] of tests) {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${name}`);
  if (ok) passed++;
}
console.log(`Resultado: ${passed}/${tests.length} testes aprovados.`);
if (passed !== tests.length) throw new Error('Falha nos testes de revisao adaptativa.');
