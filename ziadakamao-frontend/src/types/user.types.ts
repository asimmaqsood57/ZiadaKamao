export interface User {
  id: string;
  email: string;
  phone?: string;
  fullName: string;
  subscriptionTier: 'free' | 'pro' | 'plus' | 'b2b';
  subscriptionExpiresAt?: string;
  isEmailVerified: boolean;
  isOnboardingComplete: boolean;
  avatarUrl?: string;
  city?: string;
  isPublicProfile: boolean;
  referralCode?: string;
  createdAt: string;
}

export interface UserStats {
  streak: {
    currentStreak: number;
    longestStreak: number;
    totalPoints: number;
  } | null;
  monthlyIncomePkr: number;
  todayTasks: {
    total: number;
    completed: number;
    tasks: { id: string; isCompleted: boolean; title: string; points: number }[];
  };
}

export interface ShareCardData {
  user: {
    id: string;
    fullName: string;
    city?: string;
    avatarUrl?: string;
    jobTitle?: string;
    daysSinceJoined: number;
  };
  stats: {
    currentStreak: number;
    longestStreak: number;
    totalPoints: number;
    monthlyIncomePkr: number;
    totalEarnedPkr: number;
    monthlyTargetPkr: number;
  };
  chosenStream: { name: string; category: string } | null;
  milestones: { type: string; amountPkr?: number; achievedAt: string }[];
  shareUrl: string;
}
