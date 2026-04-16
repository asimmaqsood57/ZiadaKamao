import { PrismaService } from '../../prisma/prisma.service';
export declare class AnalyticsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getOverview(): Promise<{
        users: {
            total: number;
            newThisMonth: number;
            onboarded: number;
            onboardingRate: number;
        };
        income: {
            totalAllTimePkr: number;
            totalThisMonthPkr: number;
        };
        engagement: {
            tasksCompleted: number;
            dau: number;
            wau: number;
        };
    }>;
    getTotalIncome(): Promise<{
        totalPkr: number;
        totalLogs: number;
    }>;
    getActiveUsers(): Promise<{
        dau: number;
        wau: number;
        mau: number;
    }>;
}
