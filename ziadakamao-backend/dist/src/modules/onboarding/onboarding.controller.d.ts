import { OnboardingService } from './onboarding.service';
import { OnboardingDto } from './dto/onboarding.dto';
export declare class OnboardingController {
    private readonly onboardingService;
    constructor(onboardingService: OnboardingService);
    submit(userId: string, dto: OnboardingDto): Promise<{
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
    update(userId: string, dto: OnboardingDto): Promise<{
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
