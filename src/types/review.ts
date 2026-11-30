export type MasteryLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface ReviewMetrics {
  level: MasteryLevel;
  masteryLabel: string;
  accuracy: number | null;
  overdueDays: number;
  priority: number;
  isDue: boolean;
}
