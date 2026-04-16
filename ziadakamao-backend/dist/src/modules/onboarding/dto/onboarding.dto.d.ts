import { PrimarySkill, RiskTolerance } from '@prisma/client';
export declare class OnboardingDto {
    primarySkill: PrimarySkill;
    additionalSkills?: string[];
    jobTitle: string;
    yearsExperience?: number;
    companyType?: string;
    monthlyIncomeTargetPkr: number;
    freeHoursPerWeek: number;
    riskTolerance?: RiskTolerance;
    startupCapitalPkr?: number;
}
