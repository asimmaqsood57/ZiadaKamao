import { PrismaService } from '../../prisma/prisma.service';
import { TasksService } from './tasks.service';
import { NotificationsService } from '../notifications/notifications.service';
export declare class TasksScheduler {
    private readonly prisma;
    private readonly tasksService;
    private readonly notificationsService;
    private readonly logger;
    constructor(prisma: PrismaService, tasksService: TasksService, notificationsService: NotificationsService);
    generateDailyTasksForAllUsers(): Promise<void>;
    sendDailyReminders(): Promise<void>;
    checkBrokenStreaks(): Promise<void>;
}
