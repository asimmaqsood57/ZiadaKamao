import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';

export enum SharePlatform {
  WHATSAPP = 'whatsapp',
  LINKEDIN = 'linkedin',
  INSTAGRAM = 'instagram',
  COPY = 'copy',
}

export class TrackShareDto {
  @ApiProperty({ enum: SharePlatform })
  @IsEnum(SharePlatform)
  platform: SharePlatform;
}
