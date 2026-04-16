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
exports.ShareCardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let ShareCardService = class ShareCardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMyCard(userId) {
        return this.buildCardData(userId);
    }
    async getPublicCard(userId, req) {
        const viewerIp = (req.ip || '').replace('::ffff:', '');
        await this.prisma.shareCardView.create({
            data: { userId, platform: 'direct', viewerIp },
        });
        return this.buildCardData(userId);
    }
    async trackShare(userId, platform) {
        await this.prisma.shareCardView.create({
            data: { userId, platform },
        });
        return { tracked: true };
    }
    async buildCardData(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                fullName: true,
                city: true,
                avatarUrl: true,
                createdAt: true,
                onboardingProfile: {
                    select: { jobTitle: true, monthlyIncomeTargetPkr: true },
                },
                streak: {
                    select: { currentStreak: true, longestStreak: true, totalPoints: true },
                },
                milestones: {
                    where: { isPublic: true },
                    select: { type: true, amountPkr: true, achievedAt: true },
                    orderBy: { achievedAt: 'desc' },
                },
                recommendations: {
                    where: { isChosen: true },
                    select: { incomeStream: { select: { name: true, category: true } } },
                    take: 1,
                },
            },
        });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthlyIncome = await this.prisma.incomeLog.aggregate({
            where: { userId, earnedDate: { gte: startOfMonth } },
            _sum: { amountPkr: true },
        });
        const totalEarned = await this.prisma.incomeLog.aggregate({
            where: { userId },
            _sum: { amountPkr: true },
        });
        const daysSinceJoined = Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24));
        return {
            user: {
                id: user.id,
                fullName: user.fullName,
                city: user.city,
                avatarUrl: user.avatarUrl,
                jobTitle: user.onboardingProfile?.jobTitle,
                daysSinceJoined,
            },
            stats: {
                currentStreak: user.streak?.currentStreak || 0,
                longestStreak: user.streak?.longestStreak || 0,
                totalPoints: user.streak?.totalPoints || 0,
                monthlyIncomePkr: monthlyIncome._sum.amountPkr || 0,
                totalEarnedPkr: totalEarned._sum.amountPkr || 0,
                monthlyTargetPkr: user.onboardingProfile?.monthlyIncomeTargetPkr || 0,
            },
            chosenStream: user.recommendations[0]?.incomeStream || null,
            milestones: user.milestones,
            shareUrl: `https://ziadakamao.pk/share/${user.id}`,
        };
    }
};
exports.ShareCardService = ShareCardService;
exports.ShareCardService = ShareCardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ShareCardService);
//# sourceMappingURL=share-card.service.js.map