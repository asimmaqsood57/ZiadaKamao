import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString, IsDateString, Min, Max } from 'class-validator';
import { IncomeSource } from '@prisma/client';

export class LogIncomeDto {
  @ApiProperty({ example: 25000, description: 'Amount in PKR' })
  @IsInt()
  @Min(1)
  @Max(10000000)
  amountPkr: number;

  @ApiProperty({ enum: IncomeSource })
  @IsEnum(IncomeSource)
  source: IncomeSource;

  @ApiPropertyOptional({ example: 'Bookkeeping for Ahmed Traders' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'Ahmed Khan' })
  @IsOptional()
  @IsString()
  clientName?: string;

  @ApiProperty({ example: '2025-01-15' })
  @IsDateString()
  earnedDate: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  incomeStreamId?: string;
}
