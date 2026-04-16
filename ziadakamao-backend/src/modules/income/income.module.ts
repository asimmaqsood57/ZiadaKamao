import { Module } from '@nestjs/common';
import { IncomeController } from './income.controller';
import { IncomeService } from './income.service';
import { StreaksModule } from '../streaks/streaks.module';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [StreaksModule, NotificationsModule],
  controllers: [IncomeController],
  providers: [IncomeService],
  exports: [IncomeService],
})
export class IncomeModule {}
