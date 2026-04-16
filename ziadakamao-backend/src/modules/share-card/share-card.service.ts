import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { SharePlatform } from './dto/share-card.dto';
import type { Request } from 'express';

@Injectable()
export class ShareCardService {
  constructor(private readonly prisma: PrismaService) {}

  async getMyCard(userId: string) {
    return this.buildCardData(userId);
  }

  async getPublicCard(userId: string, req: Request) {
    // Track the view
    const viewerIp = (req.ip || '').replace('::ffff:', '');
    await this.prisma.shareCardView.create({
      data: { userId, platform: 'direct', viewerIp },
    });

    return this.buildCardData(userId);
  }

  async trackShare(userId: string, platform: SharePlatform) {
    await this.prisma.shareCardView.create({
      data: { userId, platform },
    });
    return { tracked: true };
  }

  private async buildCardData(userId: string) {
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

    if (!user) throw new NotFoundException('User not found');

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

    const daysSinceJoined = Math.floor(
      (Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24),
    );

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
}
