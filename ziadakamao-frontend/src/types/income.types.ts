export type IncomeSource =
  | 'bookkeeping'
  | 'tax_filing'
  | 'training'
  | 'freelancing'
  | 'consulting'
  | 'selling'
  | 'investment_return'
  | 'other';

export interface IncomeLog {
  id: string;
  userId: string;
  amountPkr: number;
  source: IncomeSource;
  description?: string;
  clientName?: string;
  earnedDate: string;
  isFirstEarning: boolean;
  createdAt: string;
}

export interface IncomeStats {
  totalPkr: number;
  goalProgress: number;
  targetPkr: number;
  logsCount: number;
  growthPercent: number;
  bySource: Partial<Record<IncomeSource, number>>;
  logs: IncomeLog[];
}

export interface DailyTask {
  id: string;
  userId: string;
  title: string;
  description?: string;
  points: number;
  taskDate: string;
  isCompleted: boolean;
  completedAt?: string;
  weekNumber: number;
  dayNumber: number;
}

export interface Streak {
  id: string;
  userId: string;
  currentStreak: number;
  longestStreak: number;
  totalPoints: number;
  lastActiveDate?: string;
}
