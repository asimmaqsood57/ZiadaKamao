export interface Post {
  id: string;
  userId: string;
  content: string;
  likesCount: number;
  isVerified: boolean;
  user: {
    id: string;
    fullName: string;
    avatarUrl?: string;
    city?: string;
    onboardingProfile?: { jobTitle: string };
  };
  createdAt: string;
}

export interface Milestone {
  id: string;
  userId: string;
  type: string;
  amountPkr?: number;
  achievedAt: string;
  isPublic: boolean;
  user: {
    id: string;
    fullName: string;
    city?: string;
    avatarUrl?: string;
    onboardingProfile?: { jobTitle: string };
  };
}

export interface LeaderboardEntry {
  rank: number;
  user: {
    id: string;
    fullName: string;
    city?: string;
    avatarUrl?: string;
    onboardingProfile?: { jobTitle: string };
  } | undefined;
  monthlyIncomePkr: number;
}
