import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getMe(userId: string) {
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

    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateMe(userId: string, dto: UpdateProfileDto) {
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

  async getStats(userId: string) {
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
}
