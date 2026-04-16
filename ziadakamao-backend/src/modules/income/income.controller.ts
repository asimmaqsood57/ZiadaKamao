import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { IncomeService } from './income.service';
import { LogIncomeDto } from './dto/log-income.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Income')
@Controller('income')
export class IncomeController {
  constructor(private readonly incomeService: IncomeService) {}

  @Post('log')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Log income entry' })
  logIncome(@CurrentUser('id') userId: string, @Body() dto: LogIncomeDto) {
    return this.incomeService.logIncome(userId, dto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get paginated income logs' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  getLogs(
    @CurrentUser('id') userId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    return this.incomeService.getLogs(userId, +page, +limit);
  }

  @Get('stats')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Monthly stats: total, goal progress, growth %' })
  getStats(@CurrentUser('id') userId: string) {
    return this.incomeService.getStats(userId);
  }

  @Get('platform-total')
  @ApiOperation({ summary: 'Public — total PKR earned by all users this month' })
  getPlatformTotal() {
    return this.incomeService.getPlatformTotal();
  }

  @Get('milestones')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Get user's achieved milestones" })
  getMilestones(@CurrentUser('id') userId: string) {
    return this.incomeService.getMilestones(userId);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete an income log' })
  deleteLog(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.incomeService.deleteLog(userId, id);
  }
}
