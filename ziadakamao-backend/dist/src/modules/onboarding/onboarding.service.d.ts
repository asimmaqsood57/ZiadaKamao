import type { Cache } from 'cache-manager';
import { PrismaService } from '../../prisma/prisma.service';
import { OnboardingDto } from './dto/onboarding.dto';
export declare class OnboardingService {
    private readonly prisma;
    private readonly cache;
    constructor(prisma: PrismaService, cache: Cache);
    submitOnboarding(userId: string, dto: OnboardingDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        primarySkill: import("@prisma/client").$Enums.PrimarySkill;
        additionalSkills: string[];
        jobTitle: string;
        yearsExperience: number | null;
        companyType: string | null;
        monthlyIncomeTargetPkr: number;
        freeHoursPerWeek: number;
        riskTolerance: import("@prisma/client").$Enums.RiskTolerance;
        startupCapitalPkr: number;
    }>;
    getProfile(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        primarySkill: import("@prisma/client").$Enums.PrimarySkill;
        additionalSkills: string[];
        jobTitle: string;
        yearsExperience: number | null;
        companyType: string | null;
        monthlyIncomeTargetPkr: number;
        freeHoursPerWeek: number;
        riskTolerance: import("@prisma/client").$Enums.RiskTolerance;
        startupCapitalPkr: number;
    }>;
}
