import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

// In production, add an AdminGuard here. For now, JWT-protected.
@ApiTags('Analytics (Admin)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('overview')
  @ApiOperation({ summary: 'Platform overview stats (admin)' })
  getOverview() {
    return this.analyticsService.getOverview();
  }

  @Get('income/total')
  @ApiOperation({ summary: 'Total PKR earned all time (admin)' })
  getTotalIncome() {
    return this.analyticsService.getTotalIncome();
  }

  @Get('users/active')
  @ApiOperation({ summary: 'DAU/WAU/MAU (admin)' })
  getActiveUsers() {
    return this.analyticsService.getActiveUsers();
  }
}
