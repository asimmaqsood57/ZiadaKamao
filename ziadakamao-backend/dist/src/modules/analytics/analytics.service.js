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
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let AnalyticsService = class AnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getOverview() {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - 7);
        const [totalUsers, totalUsersThisMonth, onboardedUsers, totalIncome, monthlyIncome, tasksCompleted, activeToday, activeThisWeek,] = await Promise.all([
            this.prisma.user.count(),
            this.prisma.user.count({ where: { createdAt: { gte: startOfMonth } } }),
            this.prisma.user.count({ where: { isOnboardingComplete: true } }),
            this.prisma.incomeLog.aggregate({ _sum: { amountPkr: true } }),
            this.prisma.incomeLog.aggregate({
                where: { earnedDate: { gte: startOfMonth } },
                _sum: { amountPkr: true },
            }),
            this.prisma.dailyTask.count({ where: { isCompleted: true } }),
            this.prisma.streak.count({ where: { lastActiveDate: { gte: startOfDay } } }),
            this.prisma.streak.count({ where: { lastActiveDate: { gte: startOfWeek } } }),
        ]);
        return {
            users: {
                total: totalUsers,
                newThisMonth: totalUsersThisMonth,
                onboarded: onboardedUsers,
                onboardingRate: totalUsers > 0 ? Math.round((onboardedUsers / totalUsers) * 100) : 0,
            },
            income: {
                totalAllTimePkr: totalIncome._sum.amountPkr || 0,
                totalThisMonthPkr: monthlyIncome._sum.amountPkr || 0,
            },
            engagement: {
                tasksCompleted,
                dau: activeToday,
                wau: activeThisWeek,
            },
        };
    }
    async getTotalIncome() {
        const result = await this.prisma.incomeLog.aggregate({
            _sum: { amountPkr: true },
            _count: true,
        });
        return {
            totalPkr: result._sum.amountPkr || 0,
            totalLogs: result._count,
        };
    }
    async getActiveUsers() {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - 7);
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const [dau, wau, mau] = await Promise.all([
            this.prisma.streak.count({ where: { lastActiveDate: { gte: startOfDay } } }),
            this.prisma.streak.count({ where: { lastActiveDate: { gte: startOfWeek } } }),
            this.prisma.streak.count({ where: { lastActiveDate: { gte: startOfMonth } } }),
        ]);
        return { dau, wau, mau };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map