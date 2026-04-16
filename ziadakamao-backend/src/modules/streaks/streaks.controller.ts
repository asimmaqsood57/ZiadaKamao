import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StreaksService } from './streaks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Streaks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('streaks')
export class StreaksController {
  constructor(private readonly streaksService: StreaksService) {}

  @Get()
  @ApiOperation({ summary: 'Get current streak and total points' })
  getStreak(@CurrentUser('id') userId: string) {
    return this.streaksService.getStreak(userId);
  }

  @Get('leaderboard')
  @ApiOperation({ summary: 'Top 50 users by points (global)' })
  getLeaderboard() {
    return this.streaksService.getLeaderboard();
  }

  @Get('leaderboard/:city')
  @ApiOperation({ summary: 'Top 50 users by points in a city' })
  getLeaderboardByCity(@Param('city') city: string) {
    return this.streaksService.getLeaderboard(city);
  }
}
