import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { StreaksService } from '../streaks/streaks.service';
import { NotificationsService } from '../notifications/notifications.service';
import { LogIncomeDto } from './dto/log-income.dto';

@Injectable()
export class IncomeService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly streaksService: StreaksService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async logIncome(userId: string, dto: LogIncomeDto) {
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
        await this.notificationsService.sendWhatsApp(
          user.phone,
          `🎉 Mubarak ho! Aapne ZiadaKamao ke zariye pehla PKR ${dto.amountPkr.toLocaleString()} kamaya! Yeh sirf shuruat hai 💪`,
        );
      }
    }

    // Check monthly goal milestones and update streak in parallel
    await Promise.all([
      this.checkMonthlyGoalMilestones(userId),
      this.checkEarningMilestones(userId, dto.amountPkr),
      this.streaksService.updateStreak(userId),
    ]);

    return log;
  }

  async getLogs(userId: string, page = 1, limit = 20) {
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

  async getStats(userId: string) {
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
    const growthPercent =
      lastMonthPkr > 0
        ? Math.round(((totalPkr - lastMonthPkr) / lastMonthPkr) * 100)
        : 100;

    const goalProgress = profile
      ? Math.min(Math.round((totalPkr / profile.monthlyIncomeTargetPkr) * 100), 100)
      : 0;

    const bySource = currentMonthLogs.reduce(
      (acc, log) => {
        acc[log.source] = (acc[log.source] || 0) + log.amountPkr;
        return acc;
      },
      {} as Record<string, number>,
    );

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

  async getMilestones(userId: string) {
    return this.prisma.userMilestone.findMany({
      where: { userId },
      orderBy: { achievedAt: 'desc' },
    });
  }

  async deleteLog(userId: string, logId: string) {
    const log = await this.prisma.incomeLog.findFirst({
      where: { id: logId, userId },
    });
    if (!log) throw new NotFoundException('Income log not found');

    await this.prisma.incomeLog.delete({ where: { id: logId } });
    return { message: 'Income log deleted' };
  }

  private async checkMonthlyGoalMilestones(userId: string) {
    const stats = await this.getStats(userId);
    const milestones = [
      { threshold: 50, type: 'GOAL_50_PERCENT' as const },
      { threshold: 100, type: 'GOAL_100_PERCENT' as const },
    ];

    for (const milestone of milestones) {
      if (stats.goalProgress >= milestone.threshold) {
        await this.prisma.userMilestone
          .create({
            data: { userId, type: milestone.type, amountPkr: stats.totalPkr },
          })
          .catch(() => null); // ignore duplicate (unique constraint)
      }
    }
  }

  private async checkEarningMilestones(userId: string, newAmount: number) {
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
}
