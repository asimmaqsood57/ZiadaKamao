import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsString,
  IsInt,
  IsOptional,
  IsArray,
  Min,
  Max,
  ArrayMaxSize,
} from 'class-validator';
import { PrimarySkill, RiskTolerance } from '@prisma/client';

export class OnboardingDto {
  @ApiProperty({ enum: PrimarySkill })
  @IsEnum(PrimarySkill)
  primarySkill: PrimarySkill;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(5)
  additionalSkills?: string[];

  @ApiProperty({ example: 'Finance Manager' })
  @IsString()
  jobTitle: string;

  @ApiPropertyOptional({ example: 5 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(50)
  yearsExperience?: number;

  @ApiPropertyOptional({ example: 'FMCG' })
  @IsOptional()
  @IsString()
  companyType?: string;

  @ApiProperty({ example: 50000, description: 'Monthly income target in PKR (10000–1000000)' })
  @IsInt()
  @Min(10000)
  @Max(1000000)
  monthlyIncomeTargetPkr: number;

  @ApiProperty({ example: 8, description: 'Free hours per week (2–40)' })
  @IsInt()
  @Min(2)
  @Max(40)
  freeHoursPerWeek: number;

  @ApiPropertyOptional({ enum: RiskTolerance, default: 'low' })
  @IsOptional()
  @IsEnum(RiskTolerance)
  riskTolerance?: RiskTolerance;

  @ApiPropertyOptional({ example: 10000, description: 'Available startup capital in PKR' })
  @IsOptional()
  @IsInt()
  @Min(0)
  startupCapitalPkr?: number;
}
