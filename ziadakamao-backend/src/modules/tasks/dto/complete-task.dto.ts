// Placeholder DTO — no body needed for task completion, but kept for extensibility
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CompleteTaskDto {
  @ApiPropertyOptional({ description: 'Optional completion note' })
  @IsOptional()
  @IsString()
  note?: string;
}
