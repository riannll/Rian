export const achievements = [
  { id: 'first', title: 'Primeiro passo', description: 'Conclua uma lição' },
  { id: 'perfect', title: 'Precisão', description: 'Acerte todas as perguntas de uma lição' },
  { id: 'xp100', title: 'Aprendiz', description: 'Acumule 100 XP' },
  { id: 'streak7', title: 'Consistente', description: 'Estude por 7 dias consecutivos' },
  { id: 'memory', title: 'Boa memória', description: 'Acerte 10 revisões' },
  { id: 'xp1000', title: 'Dedicado', description: 'Acumule 1.000 XP' },
  { id: 'explorer', title: 'Explorador', description: 'Conclua 2 lições' },
  { id: 'streak30', title: 'Disciplina', description: 'Estude por 30 dias consecutivos' },
] as const;
export type AchievementId = typeof achievements[number]['id'];
export interface AchievementData { unlocked: AchievementId[]; perfect: boolean; correctReviews: number; }
export interface Metrics { completed: number; xp: number; bestStreak: number; }
export const emptyAchievements: AchievementData = { unlocked: [], perfect: false, correctReviews: 0 };
export function evaluate(data: AchievementData, metrics: Metrics): AchievementData {
  const conditions: Record<AchievementId, boolean> = {
    first: metrics.completed >= 1, perfect: data.perfect, xp100: metrics.xp >= 100,
    streak7: metrics.bestStreak >= 7, memory: data.correctReviews >= 10,
    xp1000: metrics.xp >= 1000, explorer: metrics.completed >= 2, streak30: metrics.bestStreak >= 30,
  };
  const unlocked = achievements.filter(a => data.unlocked.includes(a.id) || conditions[a.id]).map(a => a.id);
  return unlocked.length === data.unlocked.length ? data : { ...data, unlocked };
}
export function parseAchievements(raw: string | null): AchievementData {
  if (raw === null) return emptyAchievements;
  const value = JSON.parse(raw) as AchievementData;
  if (!value || !Array.isArray(value.unlocked) || !value.unlocked.every(id => achievements.some(a => a.id === id)) || typeof value.perfect !== 'boolean' || !Number.isSafeInteger(value.correctReviews) || value.correctReviews < 0) throw new Error('Invalid achievements');
  return { ...value, unlocked: [...new Set(value.unlocked)] };
}
