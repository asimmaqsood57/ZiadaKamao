import { Controller, Post, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OnboardingService } from './onboarding.service';
import { OnboardingDto } from './dto/onboarding.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Onboarding')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post()
  @ApiOperation({ summary: 'Submit onboarding profile' })
  submit(@CurrentUser('id') userId: string, @Body() dto: OnboardingDto) {
    return this.onboardingService.submitOnboarding(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get current onboarding profile' })
  getProfile(@CurrentUser('id') userId: string) {
    return this.onboardingService.getProfile(userId);
  }

  @Patch()
  @ApiOperation({ summary: 'Update onboarding profile (clears recommendation cache)' })
  update(@CurrentUser('id') userId: string, @Body() dto: OnboardingDto) {
    return this.onboardingService.submitOnboarding(userId, dto);
  }
}
