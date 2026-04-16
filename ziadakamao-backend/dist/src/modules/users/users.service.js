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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMe(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                fullName: true,
                phone: true,
                city: true,
                avatarUrl: true,
                subscriptionTier: true,
                subscriptionExpiresAt: true,
                isEmailVerified: true,
                isOnboardingComplete: true,
                isPublicProfile: true,
                referralCode: true,
                createdAt: true,
                onboardingProfile: true,
                streak: true,
            },
        });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return user;
    }
    async updateMe(userId, dto) {
        return this.prisma.user.update({
            where: { id: userId },
            data: dto,
            select: {
                id: true,
                email: true,
                fullName: true,
                phone: true,
                city: true,
                avatarUrl: true,
                subscriptionTier: true,
                isOnboardingComplete: true,
                isPublicProfile: true,
                updatedAt: true,
            },
        });
    }
    async getStats(userId) {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const [streak, monthlyIncome, todayTasks] = await Promise.all([
            this.prisma.streak.findUnique({ where: { userId } }),
            this.prisma.incomeLog.aggregate({
                where: { userId, earnedDate: { gte: startOfMonth } },
                _sum: { amountPkr: true },
            }),
            this.prisma.dailyTask.findMany({
                where: { userId, taskDate: today },
                select: { id: true, isCompleted: true, title: true, points: true },
            }),
        ]);
        return {
            streak: streak
                ? {
                    currentStreak: streak.currentStreak,
                    longestStreak: streak.longestStreak,
                    totalPoints: streak.totalPoints,
                }
                : null,
            monthlyIncomePkr: monthlyIncome._sum.amountPkr || 0,
            todayTasks: {
                total: todayTasks.length,
                completed: todayTasks.filter((t) => t.isCompleted).length,
                tasks: todayTasks,
            },
        };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map