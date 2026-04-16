import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { StreaksService } from '../streaks/streaks.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly streaksService: StreaksService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async getTodaysTasks(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await this.prisma.dailyTask.findMany({
      where: { userId, taskDate: today },
      orderBy: { dayNumber: 'asc' },
    });

    if (existing.length > 0) return existing;

    return this.generateTodaysTasks(userId, today);
  }

  async completeTask(userId: string, taskId: string) {
    const task = await this.prisma.dailyTask.findFirst({
      where: { id: taskId, userId },
    });

    if (!task) throw new NotFoundException('Task not found');
    if (task.isCompleted) throw new BadRequestException('Task already completed');

    const completed = await this.prisma.dailyTask.update({
      where: { id: taskId },
      data: { isCompleted: true, completedAt: new Date() },
    });

    await Promise.all([
      this.streaksService.addPoints(userId, task.points),
      this.streaksService.updateStreak(userId),
    ]);

    // Check if all today's tasks are done
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const allTasks = await this.prisma.dailyTask.findMany({
      where: { userId, taskDate: today },
    });
    const allDone = allTasks.every((t) => t.isCompleted || t.id === taskId);

    if (allDone && allTasks.length > 0) {
      const [streak, user] = await Promise.all([
        this.prisma.streak.findUnique({ where: { userId } }),
        this.prisma.user.findUnique({
          where: { id: userId },
          select: { phone: true },
        }),
      ]);
      if (user?.phone && streak) {
        await this.notificationsService.sendWhatsApp(
          user.phone,
          `✅ Shabash! Aaj ke saare tasks complete! 🔥 ${streak.currentStreak} din ka streak chal raha hai. Kal bhi aana!`,
        );
      }
    }

    return completed;
  }

  async getHistory(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [tasks, total] = await Promise.all([
      this.prisma.dailyTask.findMany({
        where: { userId },
        orderBy: { taskDate: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.dailyTask.count({ where: { userId } }),
    ]);

    return {
      tasks,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  // Called by cron job for all users
  async generateForUser(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return this.generateTodaysTasks(userId, today);
  }

  private async generateTodaysTasks(userId: string, today: Date) {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: { userId, isChosen: true },
      include: { incomeStream: true },
    });

    if (!recommendation) return [];

    const weekNumber = await this.getCurrentWeekNumber(recommendation);
    const actionPlan = recommendation.actionPlan as any;
    const weekPlan = actionPlan?.weeks?.find((w: any) => w.weekNumber === weekNumber);

    if (!weekPlan?.tasks?.length) return [];

    const dayOfWeek = ((today.getDay() + 6) % 7) + 1; // 1=Mon, 7=Sun
    const dayTasks = weekPlan.tasks.filter((t: any) => t.day === dayOfWeek);

    if (dayTasks.length === 0) return [];

    return this.prisma.$transaction(
      dayTasks.map((task: any, i: number) =>
        this.prisma.dailyTask.create({
          data: {
            userId,
            recommendationId: recommendation.id,
            title: task.title,
            description: task.description,
            points: task.points || 50,
            taskDate: today,
            weekNumber,
            dayNumber: i + 1,
          },
        }),
      ),
    );
  }

  private async getCurrentWeekNumber(recommendation: { chosenAt: Date | null }): Promise<number> {
    if (!recommendation.chosenAt) return 1;
    const daysSinceChosen = Math.floor(
      (Date.now() - recommendation.chosenAt.getTime()) / (1000 * 60 * 60 * 24),
    );
    return Math.min(Math.floor(daysSinceChosen / 7) + 1, 4);
  }
}
