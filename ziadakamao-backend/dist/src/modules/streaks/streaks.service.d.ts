import { PrismaService } from '../../prisma/prisma.service';
export declare class StreaksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    updateStreak(userId: string): Promise<{
        id: string;
        updatedAt: Date;
        currentStreak: number;
        longestStreak: number;
        totalPoints: number;
        lastActiveDate: Date | null;
        isFrozen: boolean;
        userId: string;
    } | null>;
    addPoints(userId: string, points: number): Promise<{
        id: string;
        updatedAt: Date;
        currentStreak: number;
        longestStreak: number;
        totalPoints: number;
        lastActiveDate: Date | null;
        isFrozen: boolean;
        userId: string;
    }>;
    getStreak(userId: string): Promise<{
        id: string;
        updatedAt: Date;
        currentStreak: number;
        longestStreak: number;
        totalPoints: number;
        lastActiveDate: Date | null;
        isFrozen: boolean;
        userId: string;
    } | null>;
    getLeaderboard(city?: string): Promise<({
        user: {
            id: string;
            onboardingProfile: {
                jobTitle: string;
            } | null;
            fullName: string;
            avatarUrl: string | null;
            city: string | null;
        };
    } & {
        id: string;
        updatedAt: Date;
        currentStreak: number;
        longestStreak: number;
        totalPoints: number;
        lastActiveDate: Date | null;
        isFrozen: boolean;
        userId: string;
    })[]>;
    private checkStreakMilestones;
}
