import type { ReviewProgress } from './spacedRepetition';

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function counter(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}
function timestamp(value: unknown): value is number {
  return counter(value) && value <= 8.64e15;
}
function dateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T00:00:00Z');
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

// Falha explicitamente: nunca substitui dados inválidos por uma lista vazia.
export function validateReviewProgress(value: unknown): ReviewProgress[] {
  if (!Array.isArray(value)) throw new Error('Formato de progresso inválido.');
  const ids = new Set<string>();
  for (const record of value) {
    if (!object(record) || typeof record.vocabularyId !== 'string' || !record.vocabularyId.trim() ||
      !counter(record.level) || record.level > 6 || !counter(record.correctAnswers) ||
      !counter(record.wrongAnswers) || !timestamp(record.nextReview) || ids.has(record.vocabularyId)) {
      throw new Error('Registro de revisão inválido ou duplicado.');
    }
    ids.add(record.vocabularyId);
    if (record.lastReviewedAt !== undefined && !timestamp(record.lastReviewedAt)) throw new Error('Data de revisão inválida.');
    if (record.dailyHistory !== undefined) {
      if (!Array.isArray(record.dailyHistory)) throw new Error('Histórico inválido.');
      const dates = new Set<string>();
      let correct = 0, wrong = 0;
      for (const day of record.dailyHistory) {
        if (!object(day) || !dateKey(day.date) || dates.has(day.date) || !counter(day.correct) || !counter(day.wrong)) throw new Error('Dia de histórico inválido.');
        dates.add(day.date); correct += day.correct; wrong += day.wrong;
      }
      if (correct > record.correctAnswers || wrong > record.wrongAnswers) throw new Error('Histórico incompatível com os totais.');
    }
  }
  return value as ReviewProgress[];
}

export function parseReviewProgress(json: string): ReviewProgress[] {
  return validateReviewProgress(JSON.parse(json));
}
