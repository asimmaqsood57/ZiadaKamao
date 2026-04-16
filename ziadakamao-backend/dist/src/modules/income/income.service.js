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
exports.IncomeService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const streaks_service_1 = require("../streaks/streaks.service");
const notifications_service_1 = require("../notifications/notifications.service");
let IncomeService = class IncomeService {
    prisma;
    streaksService;
    notificationsService;
    constructor(prisma, streaksService, notificationsService) {
        this.prisma = prisma;
        this.streaksService = streaksService;
        this.notificationsService = notificationsService;
    }
    async logIncome(userId, dto) {
        const existingCount = await this.prisma.incomeLog.count({ where: { userId } });
        const isFirstEarning = existingCount === 0;
        const log = await this.prisma.incomeLog.create({
            data: {
                userId,
                amountPkr: dto.amountPkr,
                source: dto.source,
                description: dto.description,
                clientName: dto.clientName,
                earnedDate: new Date(dto.earnedDate),
                isFirstEarning,
                incomeStreamId: dto.incomeStreamId,
            },
        });
        if (isFirstEarning) {
            await this.prisma.userMilestone
                .create({ data: { userId, type: 'FIRST_EARNING', amountPkr: dto.amountPkr } })
                .catch(() => null);
            const user = await this.prisma.user.findUnique({
                where: { id: userId },
                select: { phone: true },
            });
            if (user?.phone) {
                await this.notificationsService.sendWhatsApp(user.phone, `🎉 Mubarak ho! Aapne ZiadaKamao ke zariye pehla PKR ${dto.amountPkr.toLocaleString()} kamaya! Yeh sirf shuruat hai 💪`);
            }
        }
        await Promise.all([
            this.checkMonthlyGoalMilestones(userId),
            this.checkEarningMilestones(userId, dto.amountPkr),
            this.streaksService.updateStreak(userId),
        ]);
        return log;
    }
    async getLogs(userId, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [logs, total] = await Promise.all([
            this.prisma.incomeLog.findMany({
                where: { userId },
                orderBy: { earnedDate: 'desc' },
                skip,
                take: limit,
                include: { incomeStream: { select: { name: true, category: true } } },
            }),
            this.prisma.incomeLog.count({ where: { userId } }),
        ]);
        return {
            logs,
            meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async getStats(userId) {
        const now = new Date();
        const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        const [currentMonthLogs, lastMonthTotal, profile] = await Promise.all([
            this.prisma.incomeLog.findMany({
                where: { userId, earnedDate: { gte: startOfCurrentMonth } },
                orderBy: { earnedDate: 'desc' },
            }),
            this.prisma.incomeLog.aggregate({
                where: { userId, earnedDate: { gte: startOfLastMonth, lte: endOfLastMonth } },
                _sum: { amountPkr: true },
            }),
            this.prisma.onboardingProfile.findUnique({ where: { userId } }),
        ]);
        const totalPkr = currentMonthLogs.reduce((sum, l) => sum + l.amountPkr, 0);
        const lastMonthPkr = lastMonthTotal._sum.amountPkr || 0;
        const growthPercent = lastMonthPkr > 0
            ? Math.round(((totalPkr - lastMonthPkr) / lastMonthPkr) * 100)
            : 100;
        const goalProgress = profile
            ? Math.min(Math.round((totalPkr / profile.monthlyIncomeTargetPkr) * 100), 100)
            : 0;
        const bySource = currentMonthLogs.reduce((acc, log) => {
            acc[log.source] = (acc[log.source] || 0) + log.amountPkr;
            return acc;
        }, {});
        return {
            totalPkr,
            goalProgress,
            targetPkr: profile?.monthlyIncomeTargetPkr || 0,
            logsCount: currentMonthLogs.length,
            growthPercent,
            bySource,
            logs: currentMonthLogs,
        };
    }
    async getPlatformTotal() {
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);
        const result = await this.prisma.incomeLog.aggregate({
            where: { earnedDate: { gte: startOfMonth } },
            _sum: { amountPkr: true },
        });
        return { totalPkr: result._sum.amountPkr || 0 };
    }
    async getMilestones(userId) {
        return this.prisma.userMilestone.findMany({
            where: { userId },
            orderBy: { achievedAt: 'desc' },
        });
    }
    async deleteLog(userId, logId) {
        const log = await this.prisma.incomeLog.findFirst({
            where: { id: logId, userId },
        });
        if (!log)
            throw new common_1.NotFoundException('Income log not found');
        await this.prisma.incomeLog.delete({ where: { id: logId } });
        return { message: 'Income log deleted' };
    }
    async checkMonthlyGoalMilestones(userId) {
        const stats = await this.getStats(userId);
        const milestones = [
            { threshold: 50, type: 'GOAL_50_PERCENT' },
            { threshold: 100, type: 'GOAL_100_PERCENT' },
        ];
        for (const milestone of milestones) {
            if (stats.goalProgress >= milestone.threshold) {
                await this.prisma.userMilestone
                    .create({
                    data: { userId, type: milestone.type, amountPkr: stats.totalPkr },
                })
                    .catch(() => null);
            }
        }
    }
    async checkEarningMilestones(userId, newAmount) {
        const allTime = await this.prisma.incomeLog.aggregate({
            where: { userId },
            _sum: { amountPkr: true },
        });
        const total = (allTime._sum.amountPkr || 0) + newAmount;
        const earning50k = total >= 50000;
        const earning100k = total >= 100000;
        if (earning50k) {
            await this.prisma.userMilestone
                .create({ data: { userId, type: 'EARNING_50K', amountPkr: total } })
                .catch(() => null);
        }
        if (earning100k) {
            await this.prisma.userMilestone
                .create({ data: { userId, type: 'EARNING_100K', amountPkr: total } })
                .catch(() => null);
        }
    }
};
exports.IncomeService = IncomeService;
exports.IncomeService = IncomeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        streaks_service_1.StreaksService,
        notifications_service_1.NotificationsService])
], IncomeService);
//# sourceMappingURL=income.service.js.map