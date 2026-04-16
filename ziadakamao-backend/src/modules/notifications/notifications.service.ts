import { Injectable } from '@nestjs/common';
import { WhatsAppService } from './whatsapp/whatsapp.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(
    private readonly whatsApp: WhatsAppService,
    private readonly prisma: PrismaService,
  ) {}

  async sendWhatsApp(phone: string, message: string): Promise<boolean> {
    return this.whatsApp.sendMessage(phone, message);
  }

  async sendDailyTaskReminder(user: { id: string; phone: string | null; fullName: string }) {
    if (!user.phone) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tasks = await this.prisma.dailyTask.findMany({
      where: { userId: user.id, taskDate: today },
    });

    const completedCount = tasks.filter((t) => t.isCompleted).length;
    const totalCount = tasks.length;

    if (totalCount === 0) return;
    if (completedCount === totalCount) return; // All done, no reminder needed

    const firstName = user.fullName.split(' ')[0];
    const message =
      totalCount > 0
        ? `📱 ${firstName}, aaj ke ${totalCount - completedCount} tasks baaki hain! Abhi complete karein aur apna streak bachayein 🔥 ziadakamao.pk`
        : `📱 ${firstName}, aaj ke tasks ready hain! Abhi kholein aur apna future banayein 💪 ziadakamao.pk`;

    await this.whatsApp.sendMessage(user.phone, message);
  }
}
