"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunityService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let CommunityService = class CommunityService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getFeed(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [posts, total] = await Promise.all([
            this.prisma.post.findMany({
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
                include: {
                    user: {
                        select: {
                            id: true,
                            fullName: true,
                            avatarUrl: true,
                            city: true,
                            onboardingProfile: { select: { jobTitle: true } },
                        },
                    },
                },
            }),
            this.prisma.post.count(),
        ]);
        return {
            posts,
            meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async createPost(userId, dto) {
        return this.prisma.post.create({
            data: { userId, content: dto.content },
            include: {
                user: {
                    select: { id: true, fullName: true, avatarUrl: true },
                },
            },
        });
    }
    async likePost(postId) {
        const post = await this.prisma.post.findUnique({ where: { id: postId } });
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        return this.prisma.post.update({
            where: { id: postId },
            data: { likesCount: { increment: 1 } },
        });
    }
    async getWinWall(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [milestones, total] = await Promise.all([
            this.prisma.userMilestone.findMany({
                where: { isPublic: true },
                orderBy: { achievedAt: 'desc' },
                skip,
                take: limit,
                include: {
                    user: {
                        select: {
                            id: true,
                            fullName: true,
                            avatarUrl: true,
                            city: true,
                            onboardingProfile: { select: { jobTitle: true } },
                        },
                    },
                },
            }),
            this.prisma.userMilestone.count({ where: { isPublic: true } }),
        ]);
        return {
            milestones,
            meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async getMonthlyLeaderboard() {
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);
        const topEarners = await this.prisma.incomeLog.groupBy({
            by: ['userId'],
            where: {
                earnedDate: { gte: startOfMonth },
                user: { isPublicProfile: true },
            },
            _sum: { amountPkr: true },
            orderBy: { _sum: { amountPkr: 'desc' } },
            take: 50,
        });
        const userIds = topEarners.map((e) => e.userId);
        const users = await this.prisma.user.findMany({
            where: { id: { in: userIds } },
            select: {
                id: true,
                fullName: true,
                city: true,
                avatarUrl: true,
                onboardingProfile: { select: { jobTitle: true } },
            },
        });
        const userMap = new Map(users.map((u) => [u.id, u]));
        return topEarners.map((entry, index) => ({
            rank: index + 1,
            user: userMap.get(entry.userId),
            monthlyIncomePkr: entry._sum.amountPkr || 0,
        }));
    }
};
exports.CommunityService = CommunityService;
exports.CommunityService = CommunityService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommunityService);
//# sourceMappingURL=community.service.js.map