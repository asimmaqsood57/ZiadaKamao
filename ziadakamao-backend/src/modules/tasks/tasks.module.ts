import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TasksScheduler } from './tasks.scheduler';
import { StreaksModule } from '../streaks/streaks.module';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [StreaksModule, NotificationsModule],
  controllers: [TasksController],
  providers: [TasksService, TasksScheduler],
  exports: [TasksService],
})
export class TasksModule {}
