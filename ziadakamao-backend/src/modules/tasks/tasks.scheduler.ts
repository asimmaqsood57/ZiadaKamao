import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PrismaService } from '../../prisma/prisma.service';
import { TasksService } from './tasks.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class TasksScheduler {
  private readonly logger = new Logger(TasksScheduler.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly tasksService: TasksService,
    private readonly notificationsService: NotificationsService,
  ) {}

  // Generate daily tasks — midnight PKT (UTC+5) = 19:00 UTC
  @Cron('0 19 * * *', { timeZone: 'UTC' })
  async generateDailyTasksForAllUsers() {
    this.logger.log('Generating daily tasks for all users...');
    const users = await this.prisma.user.findMany({
      where: { isOnboardingComplete: true },
      select: { id: true },
    });

    let generated = 0;
    for (const user of users) {
      try {
        const tasks = await this.tasksService.generateForUser(user.id);
        if (tasks.length > 0) generated++;
      } catch (err: any) {
        this.logger.error(`Task generation failed for user ${user.id}: ${err?.message}`);
      }
    }
    this.logger.log(`Daily tasks generated for ${generated}/${users.length} users`);
  }

  // WhatsApp reminders — 6 PM PKT = 13:00 UTC
  @Cron('0 13 * * *', { timeZone: 'UTC' })
  async sendDailyReminders() {
    this.logger.log('Sending daily WhatsApp reminders...');
    const users = await this.prisma.user.findMany({
      where: { isOnboardingComplete: true, phone: { not: null } },
      select: { id: true, phone: true, fullName: true },
    });

    let sent = 0;
    for (const user of users) {
      try {
        await this.notificationsService.sendDailyTaskReminder(user as any);
        sent++;
      } catch (err: any) {
        this.logger.error(`WhatsApp reminder failed for user ${user.id}: ${err?.message}`);
      }
    }
    this.logger.log(`Reminders sent to ${sent}/${users.length} users`);
  }

  // Streak integrity check — 11:59 PM PKT = 18:59 UTC
  @Cron('59 18 * * *', { timeZone: 'UTC' })
  async checkBrokenStreaks() {
    this.logger.log('Checking for broken streaks...');
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);

    const broken = await this.prisma.streak.findMany({
      where: {
        currentStreak: { gt: 0 },
        lastActiveDate: { lt: yesterday },
      },
      include: { user: { select: { phone: true } } },
    });

    for (const streak of broken) {
      if (streak.user.phone) {
        await this.notificationsService
          .sendWhatsApp(
            streak.user.phone,
            `😢 Aapka streak break ho gaya! Abhi app kholein aur ek task complete karein — abhi bhi raat baaqi hai! ziadakamao.pk`,
          )
          .catch(() => null);
      }
    }
    this.logger.log(`Streak check done — ${broken.length} broken streaks found`);
  }
}
