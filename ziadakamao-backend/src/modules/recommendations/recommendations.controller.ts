import { Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RecommendationsService } from './recommendations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Recommendations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get AI recommendations (from cache or generate)' })
  getRecommendations(@CurrentUser('id') userId: string) {
    return this.recommendationsService.getRecommendations(userId);
  }

  @Post('generate')
  @ApiOperation({ summary: 'Force regenerate recommendations (tier-gated)' })
  forceGenerate(@CurrentUser() user: any) {
    return this.recommendationsService.forceGenerate(user.id, user.subscriptionTier);
  }

  @Post(':id/choose')
  @ApiOperation({ summary: 'Choose a recommendation and generate 30-day action plan' })
  choose(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.recommendationsService.chooseRecommendation(userId, id);
  }

  @Get(':id/action-plan')
  @ApiOperation({ summary: 'Get full 30-day action plan for a recommendation' })
  getActionPlan(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.recommendationsService.getActionPlan(userId, id);
  }
}
