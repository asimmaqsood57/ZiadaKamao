import { Controller, Get, Post, Param, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import type { Request } from 'express';
import { ShareCardService } from './share-card.service';
import { TrackShareDto } from './dto/share-card.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Share Card')
@Controller('share-card')
export class ShareCardController {
  constructor(private readonly shareCardService: ShareCardService) {}

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Generate share card data for current user' })
  getMyCard(@CurrentUser('id') userId: string) {
    return this.shareCardService.getMyCard(userId);
  }

  @Get('public/:userId')
  @ApiOperation({ summary: 'Public — view shared card (no auth required)' })
  getPublicCard(@Param('userId') userId: string, @Req() req: Request) {
    return this.shareCardService.getPublicCard(userId, req);
  }

  @Post('track')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Track share event (platform: whatsapp|linkedin|instagram|copy)' })
  trackShare(@CurrentUser('id') userId: string, @Body() dto: TrackShareDto) {
    return this.shareCardService.trackShare(userId, dto.platform);
  }
}
