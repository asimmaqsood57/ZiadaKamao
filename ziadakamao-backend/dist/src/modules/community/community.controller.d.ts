import { CommunityService } from './community.service';
import { CreatePostDto } from './dto/create-post.dto';
export declare class CommunityController {
    private readonly communityService;
    constructor(communityService: CommunityService);
    getFeed(page?: number, limit?: number): Promise<{
        posts: ({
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
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            content: string;
            likesCount: number;
            isVerified: boolean;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    createPost(userId: string, dto: CreatePostDto): Promise<{
        user: {
            id: string;
            fullName: string;
            avatarUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        likesCount: number;
        isVerified: boolean;
    }>;
    likePost(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        likesCount: number;
        isVerified: boolean;
    }>;
    getWinWall(page?: number, limit?: number): Promise<{
        milestones: ({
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
            userId: string;
            amountPkr: number | null;
            type: import("@prisma/client").$Enums.MilestoneType;
            achievedAt: Date;
            isPublic: boolean;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getLeaderboard(): Promise<{
        rank: number;
        user: {
            onboardingProfile: {
                jobTitle: string;
            } | null;
            id: string;
            fullName: string;
            avatarUrl: string | null;
            city: string | null;
        } | undefined;
        monthlyIncomePkr: number;
    }[]>;
}
