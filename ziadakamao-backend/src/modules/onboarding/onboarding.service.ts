import { Injectable, NotFoundException } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { PrismaService } from '../../prisma/prisma.service';
import { OnboardingDto } from './dto/onboarding.dto';

@Injectable()
export class OnboardingService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {}

  async submitOnboarding(userId: string, dto: OnboardingDto) {
    const profile = await this.prisma.onboardingProfile.upsert({
      where: { userId },
      create: {
        userId,
        primarySkill: dto.primarySkill,
        additionalSkills: dto.additionalSkills || [],
        jobTitle: dto.jobTitle,
        yearsExperience: dto.yearsExperience,
        companyType: dto.companyType,
        monthlyIncomeTargetPkr: dto.monthlyIncomeTargetPkr,
        freeHoursPerWeek: dto.freeHoursPerWeek,
        riskTolerance: dto.riskTolerance || 'low',
        startupCapitalPkr: dto.startupCapitalPkr || 0,
      },
      update: {
        primarySkill: dto.primarySkill,
        additionalSkills: dto.additionalSkills || [],
        jobTitle: dto.jobTitle,
        yearsExperience: dto.yearsExperience,
        companyType: dto.companyType,
        monthlyIncomeTargetPkr: dto.monthlyIncomeTargetPkr,
        freeHoursPerWeek: dto.freeHoursPerWeek,
        riskTolerance: dto.riskTolerance || 'low',
        startupCapitalPkr: dto.startupCapitalPkr || 0,
      },
    });

    // Invalidate recommendation cache when profile changes
    await this.cache.del(`recs:${userId}`);

    return profile;
  }

  async getProfile(userId: string) {
    const profile = await this.prisma.onboardingProfile.findUnique({
      where: { userId },
    });
    if (!profile) throw new NotFoundException('Onboarding profile not found');
    return profile;
  }
}
