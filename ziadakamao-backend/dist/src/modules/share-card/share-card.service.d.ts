import { PrismaService } from '../../prisma/prisma.service';
import { SharePlatform } from './dto/share-card.dto';
import type { Request } from 'express';
export declare class ShareCardService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getMyCard(userId: string): Promise<{
        user: {
            id: string;
            fullName: string;
            city: string | null;
            avatarUrl: string | null;
            jobTitle: string | undefined;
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
        chosenStream: {
            name: string;
            category: import("@prisma/client").$Enums.IncomeCategory;
        };
        milestones: {
            amountPkr: number | null;
            type: import("@prisma/client").$Enums.MilestoneType;
            achievedAt: Date;
        }[];
        shareUrl: string;
    }>;
    getPublicCard(userId: string, req: Request): Promise<{
        user: {
            id: string;
            fullName: string;
            city: string | null;
            avatarUrl: string | null;
            jobTitle: string | undefined;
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
        chosenStream: {
            name: string;
            category: import("@prisma/client").$Enums.IncomeCategory;
        };
        milestones: {
            amountPkr: number | null;
            type: import("@prisma/client").$Enums.MilestoneType;
            achievedAt: Date;
        }[];
        shareUrl: string;
    }>;
    trackShare(userId: string, platform: SharePlatform): Promise<{
        tracked: boolean;
    }>;
    private buildCardData;
}
