import { PrismaService } from '../../prisma/prisma.service';
import { StreaksService } from '../streaks/streaks.service';
import { NotificationsService } from '../notifications/notifications.service';
import { LogIncomeDto } from './dto/log-income.dto';
export declare class IncomeService {
    private readonly prisma;
    private readonly streaksService;
    private readonly notificationsService;
    constructor(prisma: PrismaService, streaksService: StreaksService, notificationsService: NotificationsService);
    logIncome(userId: string, dto: LogIncomeDto): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        userId: string;
        amountPkr: number;
        incomeStreamId: string | null;
        source: import("@prisma/client").$Enums.IncomeSource;
        clientName: string | null;
        earnedDate: Date;
        isFirstEarning: boolean;
    }>;
    getLogs(userId: string, page?: number, limit?: number): Promise<{
        logs: ({
            incomeStream: {
                name: string;
                category: import("@prisma/client").$Enums.IncomeCategory;
            } | null;
        } & {
            id: string;
            description: string | null;
            createdAt: Date;
            userId: string;
            amountPkr: number;
            incomeStreamId: string | null;
            source: import("@prisma/client").$Enums.IncomeSource;
            clientName: string | null;
            earnedDate: Date;
            isFirstEarning: boolean;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getStats(userId: string): Promise<{
        totalPkr: number;
        goalProgress: number;
        targetPkr: number;
        logsCount: number;
        growthPercent: number;
        bySource: Record<string, number>;
        logs: {
            id: string;
            description: string | null;
            createdAt: Date;
            userId: string;
            amountPkr: number;
            incomeStreamId: string | null;
            source: import("@prisma/client").$Enums.IncomeSource;
            clientName: string | null;
            earnedDate: Date;
            isFirstEarning: boolean;
        }[];
    }>;
    getPlatformTotal(): Promise<{
        totalPkr: number;
    }>;
    getMilestones(userId: string): Promise<{
        id: string;
        type: import("@prisma/client").$Enums.MilestoneType;
        userId: string;
        amountPkr: number | null;
        achievedAt: Date;
        isPublic: boolean;
    }[]>;
    deleteLog(userId: string, logId: string): Promise<{
        message: string;
    }>;
    private checkMonthlyGoalMilestones;
    private checkEarningMilestones;
}
