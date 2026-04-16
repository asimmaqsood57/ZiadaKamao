import { z } from 'zod';

export const onboardingSchema = z.object({
  primarySkill: z.string().min(1, 'Skill select karein'),
  additionalSkills: z.array(z.string()).default([]),
  jobTitle: z.string().min(2, 'Job title likhein'),
  yearsExperience: z.number().min(0).max(50).optional(),
  monthlyIncomeTargetPkr: z
    .number()
    .min(10000, 'Target kam se kam PKR 10,000 hona chahiye')
    .max(1000000, 'Target zyada se zyada PKR 10 lakh hona chahiye'),
  freeHoursPerWeek: z
    .number()
    .min(2, 'Kam se kam 2 ghante chahiye')
    .max(40, 'Zyada se zyada 40 ghante'),
  riskTolerance: z.enum(['very_low', 'low', 'medium', 'high']).default('low'),
  startupCapitalPkr: z.number().min(0).default(0),
});

export type OnboardingForm = z.infer<typeof onboardingSchema>;
