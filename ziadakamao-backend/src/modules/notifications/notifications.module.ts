import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { WhatsAppService } from './whatsapp/whatsapp.service';

@Module({
  providers: [NotificationsService, WhatsAppService],
  exports: [NotificationsService],
})
export class NotificationsModule {}
