import { TasksService } from './tasks.service';
import { CompleteTaskDto } from './dto/complete-task.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    getTodaysTasks(userId: string): Promise<any[]>;
    completeTask(userId: string, id: string, _dto: CompleteTaskDto): Promise<{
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
}
