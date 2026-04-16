export interface IncomeStream {
  id: string;
  name: string;
  nameUrdu?: string;
  category: 'freelancing' | 'teaching' | 'business' | 'investment' | 'consulting';
  minEarningPkr: number;
  maxEarningPkr: number;
  minHoursPerWeek: number;
  maxHoursPerWeek: number;
  startupCostPkr: number;
  riskLevel: 'very_low' | 'low' | 'medium' | 'high';
  description: string;
  platforms: string[];
  tags: string[];
}

export interface ActionTask {
  day: number;
  title: string;
  description: string;
  points: number;
  estimatedMinutes: number;
}

export interface Week {
  weekNumber: number;
  theme: string;
  goal: string;
  tasks: ActionTask[];
}

export interface ActionPlan {
  weeks: Week[];
}

export interface Recommendation {
  id: string;
  userId: string;
  incomeStream: IncomeStream;
  matchScore: number;
  personalizedReason: string;
  actionPlan: ActionPlan | Record<string, unknown>;
  rank: number;
  isChosen: boolean;
  chosenAt?: string;
  createdAt: string;
}
