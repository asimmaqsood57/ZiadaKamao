import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'Pehla client mil gaya! PKR 15,000 ka project 🎉' })
  @IsString()
  @MinLength(5)
  @MaxLength(500)
  content: string;
}
