import { IncomeService } from './income.service';
import { LogIncomeDto } from './dto/log-income.dto';
export declare class IncomeController {
    private readonly incomeService;
    constructor(incomeService: IncomeService);
    logIncome(userId: string, dto: LogIncomeDto): Promise<{
        id: string;
        createdAt: Date;
        description: string | null;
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
            createdAt: Date;
            description: string | null;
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
            createdAt: Date;
            description: string | null;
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
        userId: string;
        amountPkr: number | null;
        type: import("@prisma/client").$Enums.MilestoneType;
        achievedAt: Date;
        isPublic: boolean;
    }[]>;
    deleteLog(userId: string, id: string): Promise<{
        message: string;
    }>;
}
