import { RecommendationsService } from './recommendations.service';
export declare class RecommendationsController {
    private readonly recommendationsService;
    constructor(recommendationsService: RecommendationsService);
    getRecommendations(userId: string): Promise<{}>;
    forceGenerate(user: any): Promise<any[]>;
    choose(userId: string, id: string): Promise<{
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
    getActionPlan(userId: string, id: string): Promise<{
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
}
