import type { Cache } from 'cache-manager';
import { PrismaService } from '../../prisma/prisma.service';
export declare class RecommendationsService {
    private readonly prisma;
    private readonly cache;
    private readonly anthropic;
    constructor(prisma: PrismaService, cache: Cache);
    getRecommendations(userId: string): Promise<{}>;
    forceGenerate(userId: string, subscriptionTier: string): Promise<any[]>;
    chooseRecommendation(userId: string, recommendationId: string): Promise<{
        actionPlan: any;
        incomeStream: {
            id: string;
            createdAt: Date;
            name: string;
            tags: string[];
            description: string;
            nameUrdu: string | null;
            category: import("@prisma/client").$Enums.IncomeCategory;
            targetSkills: string[];
            minEarningPkr: number;
            maxEarningPkr: number;
            minHoursPerWeek: number;
            maxHoursPerWeek: number;
            startupCostPkr: number;
            riskLevel: import("@prisma/client").$Enums.RiskLevel;
            platforms: string[];
            actionPlanTemplate: import("@prisma/client/runtime/client").JsonValue | null;
            isActive: boolean;
        };
        id: string;
        createdAt: Date;
        userId: string;
        incomeStreamId: string;
        matchScore: number;
        personalizedReason: string;
        rank: number;
        isChosen: boolean;
        chosenAt: Date | null;
    }>;
    getActionPlan(userId: string, recommendationId: string): Promise<{
        incomeStream: {
            id: string;
            createdAt: Date;
            name: string;
            tags: string[];
            description: string;
            nameUrdu: string | null;
            category: import("@prisma/client").$Enums.IncomeCategory;
            targetSkills: string[];
            minEarningPkr: number;
            maxEarningPkr: number;
            minHoursPerWeek: number;
            maxHoursPerWeek: number;
            startupCostPkr: number;
            riskLevel: import("@prisma/client").$Enums.RiskLevel;
            platforms: string[];
            actionPlanTemplate: import("@prisma/client/runtime/client").JsonValue | null;
            isActive: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        incomeStreamId: string;
        matchScore: number;
        personalizedReason: string;
        actionPlan: import("@prisma/client/runtime/client").JsonValue;
        rank: number;
        isChosen: boolean;
        chosenAt: Date | null;
    }>;
    private generate;
    private getCacheTtl;
}
