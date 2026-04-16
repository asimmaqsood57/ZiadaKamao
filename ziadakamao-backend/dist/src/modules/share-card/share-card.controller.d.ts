import type { Request } from 'express';
import { ShareCardService } from './share-card.service';
import { TrackShareDto } from './dto/share-card.dto';
export declare class ShareCardController {
    private readonly shareCardService;
    constructor(shareCardService: ShareCardService);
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
            type: import("@prisma/client").$Enums.MilestoneType;
            amountPkr: number | null;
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
            type: import("@prisma/client").$Enums.MilestoneType;
            amountPkr: number | null;
            achievedAt: Date;
        }[];
        shareUrl: string;
    }>;
    trackShare(userId: string, dto: TrackShareDto): Promise<{
        tracked: boolean;
    }>;
}
