import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverview() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - 7);

    const [
      totalUsers,
      totalUsersThisMonth,
      onboardedUsers,
      totalIncome,
      monthlyIncome,
      tasksCompleted,
      activeToday,
      activeThisWeek,
    ] = await Promise.all([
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
        onboardingRate:
          totalUsers > 0 ? Math.round((onboardedUsers / totalUsers) * 100) : 0,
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
}
