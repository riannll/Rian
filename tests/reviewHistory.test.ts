import { createProgress, updateProgress } from '../src/services/spacedRepetition';
import { getWeeklyHistory, localDateKey } from '../src/services/reviewHistory';
import { parseReviewProgress, validateReviewProgress } from '../src/services/reviewValidation';
const now = new Date(2026, 10, 29, 12).getTime();
const old = { vocabularyId: 'hello', level: 2, correctAnswers: 8, wrongAnswers: 3, nextReview: now };
const first = updateProgress(old, true, now);
const second = updateProgress(first, false, now);
const prior = new Date(2026, 10, 28, 12).getTime();
const other = updateProgress(createProgress('other'), true, prior);
const weekly = getWeeklyHistory([second, other], now);
let passed = 0;
function test(name: string, fn: () => boolean) {
  if (!fn()) throw new Error(`FAIL: ${name}`);
  passed++; console.log(`PASS: ${name}`);
}
function rejects(value: unknown) { try { validateReviewProgress(value); return false; } catch { return true; } }
test('Dados antigos preservados', () => JSON.stringify(parseReviewProgress(JSON.stringify([old]))) === JSON.stringify([old]));
test('Sem historico inventado', () => getWeeklyHistory([old], now).total === 0);
test('Acerto preserva total e intervalo', () => first.correctAnswers === 9 && first.level === 3 && first.nextReview === now + 7*86400000);
test('Erro preserva total e intervalo', () => second.wrongAnswers === 4 && second.level === 0 && second.nextReview === now + 600000);
test('Ultima revisao', () => second.lastReviewedAt === now);
test('Agrupamento diario', () => second.dailyHistory?.length === 1 && second.dailyHistory[0].correct === 1 && second.dailyHistory[0].wrong === 1);
test('Data local', () => localDateKey(now) === '2026-11-29');
test('Sete dias e agregacao', () => weekly.days.length === 7 && weekly.total === 3 && weekly.accuracy === 67);
test('Fora da janela', () => getWeeklyHistory([other], now + 8*86400000).total === 0);
test('Sem mutacao', () => first.dailyHistory?.[0].wrong === 0 && old.correctAnswers === 8);
test('Round trip', () => JSON.stringify(parseReviewProgress(JSON.stringify([second]))) === JSON.stringify([second]));
test('Formato invalido', () => rejects({}));
test('Nivel invalido', () => rejects([{...old, level: 7}]));
test('Contador invalido', () => rejects([{...old, wrongAnswers: -1}]));
test('Data invalida', () => rejects([{...old, nextReview: NaN}]));
test('Duplicatas', () => rejects([old, old]));
test('Historico invalido', () => rejects([{...old, dailyHistory: [{date:'2026-02-30', correct:1, wrong:0}]}]));
test('Historico excedente', () => rejects([{...old, dailyHistory: [{date:'2026-11-29', correct:99, wrong:0}]}]));
test('JSON corrompido', () => { try { parseReviewProgress('{'); return false; } catch { return true; } });
console.log(`Resultado: ${passed}/19 testes aprovados.`);
