"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const streaks_service_1 = require("../streaks/streaks.service");
const notifications_service_1 = require("../notifications/notifications.service");
let TasksService = class TasksService {
    prisma;
    streaksService;
    notificationsService;
    constructor(prisma, streaksService, notificationsService) {
        this.prisma = prisma;
        this.streaksService = streaksService;
        this.notificationsService = notificationsService;
    }
    async getTodaysTasks(userId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const existing = await this.prisma.dailyTask.findMany({
            where: { userId, taskDate: today },
            orderBy: { dayNumber: 'asc' },
        });
        if (existing.length > 0)
            return existing;
        return this.generateTodaysTasks(userId, today);
    }
    async completeTask(userId, taskId) {
        const task = await this.prisma.dailyTask.findFirst({
            where: { id: taskId, userId },
        });
        if (!task)
            throw new common_1.NotFoundException('Task not found');
        if (task.isCompleted)
            throw new common_1.BadRequestException('Task already completed');
        const completed = await this.prisma.dailyTask.update({
            where: { id: taskId },
            data: { isCompleted: true, completedAt: new Date() },
        });
        await Promise.all([
            this.streaksService.addPoints(userId, task.points),
            this.streaksService.updateStreak(userId),
        ]);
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
                await this.notificationsService.sendWhatsApp(user.phone, `✅ Shabash! Aaj ke saare tasks complete! 🔥 ${streak.currentStreak} din ka streak chal raha hai. Kal bhi aana!`);
            }
        }
        return completed;
    }
    async getHistory(userId, page = 1, limit = 20) {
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
    async generateForUser(userId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return this.generateTodaysTasks(userId, today);
    }
    async generateTodaysTasks(userId, today) {
        const recommendation = await this.prisma.recommendation.findFirst({
            where: { userId, isChosen: true },
            include: { incomeStream: true },
        });
        if (!recommendation)
            return [];
        const weekNumber = await this.getCurrentWeekNumber(recommendation);
        const actionPlan = recommendation.actionPlan;
        const weekPlan = actionPlan?.weeks?.find((w) => w.weekNumber === weekNumber);
        if (!weekPlan?.tasks?.length)
            return [];
        const dayOfWeek = ((today.getDay() + 6) % 7) + 1;
        const dayTasks = weekPlan.tasks.filter((t) => t.day === dayOfWeek);
        if (dayTasks.length === 0)
            return [];
        return this.prisma.$transaction(dayTasks.map((task, i) => this.prisma.dailyTask.create({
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
        })));
    }
    async getCurrentWeekNumber(recommendation) {
        if (!recommendation.chosenAt)
            return 1;
        const daysSinceChosen = Math.floor((Date.now() - recommendation.chosenAt.getTime()) / (1000 * 60 * 60 * 24));
        return Math.min(Math.floor(daysSinceChosen / 7) + 1, 4);
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        streaks_service_1.StreaksService,
        notifications_service_1.NotificationsService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map