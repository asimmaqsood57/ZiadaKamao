import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CompleteTaskDto } from './dto/complete-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Tasks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get('today')
  @ApiOperation({ summary: "Get today's 3 tasks" })
  getTodaysTasks(@CurrentUser('id') userId: string) {
    return this.tasksService.getTodaysTasks(userId);
  }

  @Post(':id/complete')
  @ApiOperation({ summary: 'Complete a task — awards points and updates streak' })
  completeTask(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
    @Body() _dto: CompleteTaskDto,
  ) {
    return this.tasksService.completeTask(userId, id);
  }

  @Get('history')
  @ApiOperation({ summary: 'Paginated task history' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  getHistory(
    @CurrentUser('id') userId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    return this.tasksService.getHistory(userId, +page, +limit);
  }
}
