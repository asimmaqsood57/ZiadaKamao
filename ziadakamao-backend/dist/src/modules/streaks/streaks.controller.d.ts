import { StreaksService } from './streaks.service';
export declare class StreaksController {
    private readonly streaksService;
    constructor(streaksService: StreaksService);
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
    getLeaderboard(): Promise<({
        user: {
            onboardingProfile: {
                jobTitle: string;
            } | null;
            id: string;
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
    getLeaderboardByCity(city: string): Promise<({
        user: {
            onboardingProfile: {
                jobTitle: string;
            } | null;
            id: string;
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
}
