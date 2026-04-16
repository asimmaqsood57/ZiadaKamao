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
exports.StreaksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let StreaksService = class StreaksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async updateStreak(userId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const streak = await this.prisma.streak.findUnique({ where: { userId } });
        if (!streak)
            return null;
        const lastActive = streak.lastActiveDate ? new Date(streak.lastActiveDate) : null;
        if (lastActive) {
            lastActive.setHours(0, 0, 0, 0);
            if (lastActive.getTime() === today.getTime()) {
                return streak;
            }
            if (lastActive.getTime() === yesterday.getTime()) {
                const newStreak = streak.currentStreak + 1;
                const updated = await this.prisma.streak.update({
                    where: { userId },
                    data: {
                        currentStreak: newStreak,
                        longestStreak: Math.max(streak.longestStreak, newStreak),
                        lastActiveDate: today,
                    },
                });
                await this.checkStreakMilestones(userId, newStreak);
                return updated;
            }
        }
        return this.prisma.streak.update({
            where: { userId },
            data: { currentStreak: 1, lastActiveDate: today },
        });
    }
    async addPoints(userId, points) {
        return this.prisma.streak.update({
            where: { userId },
            data: { totalPoints: { increment: points } },
        });
    }
    async getStreak(userId) {
        return this.prisma.streak.findUnique({ where: { userId } });
    }
    async getLeaderboard(city) {
        const where = city
            ? { user: { isPublicProfile: true, city } }
            : { user: { isPublicProfile: true } };
        return this.prisma.streak.findMany({
            where,
            orderBy: { totalPoints: 'desc' },
            take: 50,
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        city: true,
                        avatarUrl: true,
                        onboardingProfile: { select: { jobTitle: true } },
                    },
                },
            },
        });
    }
    async checkStreakMilestones(userId, currentStreak) {
        const milestoneMap = {
            7: 'STREAK_7',
            30: 'STREAK_30',
            90: 'STREAK_90',
        };
        const milestoneType = milestoneMap[currentStreak];
        if (milestoneType) {
            await this.prisma.userMilestone
                .create({ data: { userId, type: milestoneType } })
                .catch(() => null);
        }
    }
};
exports.StreaksService = StreaksService;
exports.StreaksService = StreaksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StreaksService);
//# sourceMappingURL=streaks.service.js.map