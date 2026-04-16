import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class CommunityService {
  constructor(private readonly prisma: PrismaService) {}

  async getFeed(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [posts, total] = await Promise.all([
      this.prisma.post.findMany({
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              avatarUrl: true,
              city: true,
              onboardingProfile: { select: { jobTitle: true } },
            },
          },
        },
      }),
      this.prisma.post.count(),
    ]);

    return {
      posts,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async createPost(userId: string, dto: CreatePostDto) {
    return this.prisma.post.create({
      data: { userId, content: dto.content },
      include: {
        user: {
          select: { id: true, fullName: true, avatarUrl: true },
        },
      },
    });
  }

  async likePost(postId: string) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } });
    if (!post) throw new NotFoundException('Post not found');

    return this.prisma.post.update({
      where: { id: postId },
      data: { likesCount: { increment: 1 } },
    });
  }

  async getWinWall(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [milestones, total] = await Promise.all([
      this.prisma.userMilestone.findMany({
        where: { isPublic: true },
        orderBy: { achievedAt: 'desc' },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              avatarUrl: true,
              city: true,
              onboardingProfile: { select: { jobTitle: true } },
            },
          },
        },
      }),
      this.prisma.userMilestone.count({ where: { isPublic: true } }),
    ]);

    return {
      milestones,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async getMonthlyLeaderboard() {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const topEarners = await this.prisma.incomeLog.groupBy({
      by: ['userId'],
      where: {
        earnedDate: { gte: startOfMonth },
        user: { isPublicProfile: true },
      },
      _sum: { amountPkr: true },
      orderBy: { _sum: { amountPkr: 'desc' } },
      take: 50,
    });

    const userIds = topEarners.map((e) => e.userId);
    const users = await this.prisma.user.findMany({
      where: { id: { in: userIds } },
      select: {
        id: true,
        fullName: true,
        city: true,
        avatarUrl: true,
        onboardingProfile: { select: { jobTitle: true } },
      },
    });

    const userMap = new Map(users.map((u) => [u.id, u]));

    return topEarners.map((entry, index) => ({
      rank: index + 1,
      user: userMap.get(entry.userId),
      monthlyIncomePkr: entry._sum.amountPkr || 0,
    }));
  }
}
