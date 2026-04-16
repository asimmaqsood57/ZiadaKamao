import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class StreaksService {
  constructor(private readonly prisma: PrismaService) {}

  async updateStreak(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const streak = await this.prisma.streak.findUnique({ where: { userId } });
    if (!streak) return null;

    const lastActive = streak.lastActiveDate ? new Date(streak.lastActiveDate) : null;
    if (lastActive) {
      lastActive.setHours(0, 0, 0, 0);

      if (lastActive.getTime() === today.getTime()) {
        return streak; // Already active today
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

        // Check streak milestones
        await this.checkStreakMilestones(userId, newStreak);
        return updated;
      }
    }

    // First time or streak broken
    return this.prisma.streak.update({
      where: { userId },
      data: { currentStreak: 1, lastActiveDate: today },
    });
  }

  async addPoints(userId: string, points: number) {
    return this.prisma.streak.update({
      where: { userId },
      data: { totalPoints: { increment: points } },
    });
  }

  async getStreak(userId: string) {
    return this.prisma.streak.findUnique({ where: { userId } });
  }

  async getLeaderboard(city?: string) {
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

  private async checkStreakMilestones(userId: string, currentStreak: number) {
    const milestoneMap: Record<number, any> = {
      7: 'STREAK_7',
      30: 'STREAK_30',
      90: 'STREAK_90',
    };

    const milestoneType = milestoneMap[currentStreak];
    if (milestoneType) {
      await this.prisma.userMilestone
        .create({ data: { userId, type: milestoneType } })
        .catch(() => null); // ignore duplicate
    }
  }
}
