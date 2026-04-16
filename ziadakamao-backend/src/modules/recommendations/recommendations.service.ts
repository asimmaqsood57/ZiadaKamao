import {
  Injectable,
  BadRequestException,
  ForbiddenException,
  NotFoundException,
  Inject,
} from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import Anthropic from '@anthropic-ai/sdk';
import { PrismaService } from '../../prisma/prisma.service';
import { buildRecommendationPrompt } from './ai/recommendation.prompt';
import { buildActionPlanPrompt } from './ai/action-plan.prompt';

@Injectable()
export class RecommendationsService {
  private readonly anthropic: Anthropic;

  constructor(
    private readonly prisma: PrismaService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {
    this.anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }

  async getRecommendations(userId: string) {
    const cacheKey = `recs:${userId}`;
    const cached = await this.cache.get(cacheKey);
    if (cached) return cached;

    return this.generate(userId, cacheKey);
  }

  async forceGenerate(userId: string, subscriptionTier: string) {
    // Free tier cannot refresh
    if (subscriptionTier === 'free') {
      const existing = await this.prisma.recommendation.findMany({ where: { userId } });
      if (existing.length > 0) {
        throw new ForbiddenException('Free tier cannot regenerate recommendations');
      }
    }

    const cacheKey = `recs:${userId}`;
    await this.cache.del(cacheKey);
    return this.generate(userId, cacheKey);
  }

  async chooseRecommendation(userId: string, recommendationId: string) {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: { id: recommendationId, userId },
      include: { incomeStream: true },
    });

    if (!recommendation) throw new NotFoundException('Recommendation not found');

    // Unset previous choice
    await this.prisma.recommendation.updateMany({
      where: { userId, isChosen: true },
      data: { isChosen: false, chosenAt: null },
    });

    const chosen = await this.prisma.recommendation.update({
      where: { id: recommendationId },
      data: { isChosen: true, chosenAt: new Date() },
      include: { incomeStream: true },
    });

    // Generate action plan
    const profile = await this.prisma.onboardingProfile.findUnique({ where: { userId } });
    if (!profile) throw new BadRequestException('Onboarding profile not found');

    const planPrompt = buildActionPlanPrompt(profile, chosen.incomeStream);
    const planMessage = await this.anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 4000,
      messages: [{ role: 'user', content: planPrompt }],
    });

    const planContent = planMessage.content[0];
    if (planContent.type !== 'text') throw new Error('Unexpected AI response type');

    let actionPlan: any;
    try {
      actionPlan = JSON.parse(planContent.text);
    } catch {
      throw new Error('AI returned invalid JSON for action plan');
    }

    await this.prisma.$transaction([
      this.prisma.recommendation.update({
        where: { id: recommendationId },
        data: { actionPlan },
      }),
      this.prisma.user.update({
        where: { id: userId },
        data: { isOnboardingComplete: true },
      }),
    ]);

    return { ...chosen, actionPlan };
  }

  async getActionPlan(userId: string, recommendationId: string) {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: { id: recommendationId, userId },
      include: { incomeStream: true },
    });
    if (!recommendation) throw new NotFoundException('Recommendation not found');
    return recommendation;
  }

  private async generate(userId: string, cacheKey: string) {
    const profile = await this.prisma.onboardingProfile.findUnique({ where: { userId } });
    if (!profile) throw new BadRequestException('Complete onboarding first');

    const streams = await this.prisma.incomeStream.findMany({ where: { isActive: true } });

    // Hard filter by time and capital
    const filtered = streams.filter(
      (s) =>
        s.minHoursPerWeek <= profile.freeHoursPerWeek &&
        s.startupCostPkr <= profile.startupCapitalPkr + 5000,
    );

    const prompt = buildRecommendationPrompt(profile, filtered.length > 0 ? filtered : streams);
    const message = await this.anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== 'text') throw new Error('Unexpected AI response type');

    let aiResult: any;
    try {
      aiResult = JSON.parse(content.text);
    } catch {
      throw new Error('AI returned invalid JSON for recommendations');
    }

    // Delete old recommendations
    await this.prisma.recommendation.deleteMany({ where: { userId } });

    const available = filtered.length > 0 ? filtered : streams;
    const saved = await Promise.all(
      aiResult.recommendations.slice(0, 3).map(async (rec: any, index: number) => {
        const stream =
          available.find((s) => s.name === rec.incomeStreamName) || available[index % available.length];

        return this.prisma.recommendation.create({
          data: {
            userId,
            incomeStreamId: stream.id,
            matchScore: rec.matchScore || 70,
            personalizedReason: rec.personalizedReason || '',
            actionPlan: {},
            rank: index + 1,
          },
          include: { incomeStream: true },
        });
      }),
    );

    const ttl = this.getCacheTtl(profile.startupCapitalPkr);
    await this.cache.set(cacheKey, saved, ttl);

    return saved;
  }

  private getCacheTtl(_capital: number): number {
    // Default 30-day TTL — enforcement is done in forceGenerate based on tier
    return 30 * 24 * 60 * 60 * 1000;
  }
}
