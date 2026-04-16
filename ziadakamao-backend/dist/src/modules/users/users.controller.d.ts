import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getMe(userId: string): Promise<{
        onboardingProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            primarySkill: import("@prisma/client").$Enums.PrimarySkill;
            additionalSkills: string[];
            jobTitle: string;
            yearsExperience: number | null;
            companyType: string | null;
            monthlyIncomeTargetPkr: number;
            freeHoursPerWeek: number;
            riskTolerance: import("@prisma/client").$Enums.RiskTolerance;
            startupCapitalPkr: number;
        } | null;
        streak: {
            id: string;
            updatedAt: Date;
            currentStreak: number;
            longestStreak: number;
            totalPoints: number;
            lastActiveDate: Date | null;
            isFrozen: boolean;
            userId: string;
        } | null;
        id: string;
        email: string;
        referralCode: string | null;
        phone: string | null;
        fullName: string;
        subscriptionTier: import("@prisma/client").$Enums.SubscriptionTier;
        subscriptionExpiresAt: Date | null;
        isEmailVerified: boolean;
        isOnboardingComplete: boolean;
        avatarUrl: string | null;
        city: string | null;
        isPublicProfile: boolean;
        createdAt: Date;
    }>;
    updateMe(userId: string, dto: UpdateProfileDto): Promise<{
        id: string;
        email: string;
        phone: string | null;
        fullName: string;
        subscriptionTier: import("@prisma/client").$Enums.SubscriptionTier;
        isOnboardingComplete: boolean;
        avatarUrl: string | null;
        city: string | null;
        isPublicProfile: boolean;
        updatedAt: Date;
    }>;
    getStats(userId: string): Promise<{
        streak: {
            currentStreak: number;
            longestStreak: number;
            totalPoints: number;
        } | null;
        monthlyIncomePkr: number;
        todayTasks: {
            total: number;
            completed: number;
            tasks: {
                id: string;
                title: string;
                points: number;
                isCompleted: boolean;
            }[];
        };
    }>;
}
