import { PrismaService } from '../../prisma/prisma.service';
import { StreaksService } from '../streaks/streaks.service';
import { NotificationsService } from '../notifications/notifications.service';
export declare class TasksService {
    private readonly prisma;
    private readonly streaksService;
    private readonly notificationsService;
    constructor(prisma: PrismaService, streaksService: StreaksService, notificationsService: NotificationsService);
    getTodaysTasks(userId: string): Promise<any[]>;
    completeTask(userId: string, taskId: string): Promise<{
        id: string;
        createdAt: Date;
        description: string | null;
        userId: string;
        recommendationId: string | null;
        title: string;
        points: number;
        taskDate: Date;
        isCompleted: boolean;
        completedAt: Date | null;
        weekNumber: number;
        dayNumber: number;
    }>;
    getHistory(userId: string, page?: number, limit?: number): Promise<{
        tasks: {
            id: string;
            createdAt: Date;
            description: string | null;
            userId: string;
            recommendationId: string | null;
            title: string;
            points: number;
            taskDate: Date;
            isCompleted: boolean;
            completedAt: Date | null;
            weekNumber: number;
            dayNumber: number;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    generateForUser(userId: string): Promise<any[]>;
    private generateTodaysTasks;
    private getCurrentWeekNumber;
}
