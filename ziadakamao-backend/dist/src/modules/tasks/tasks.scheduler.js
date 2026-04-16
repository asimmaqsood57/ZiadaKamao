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
var TasksScheduler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksScheduler = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const prisma_service_1 = require("../../prisma/prisma.service");
const tasks_service_1 = require("./tasks.service");
const notifications_service_1 = require("../notifications/notifications.service");
let TasksScheduler = TasksScheduler_1 = class TasksScheduler {
    prisma;
    tasksService;
    notificationsService;
    logger = new common_1.Logger(TasksScheduler_1.name);
    constructor(prisma, tasksService, notificationsService) {
        this.prisma = prisma;
        this.tasksService = tasksService;
        this.notificationsService = notificationsService;
    }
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
                if (tasks.length > 0)
                    generated++;
            }
            catch (err) {
                this.logger.error(`Task generation failed for user ${user.id}: ${err?.message}`);
            }
        }
        this.logger.log(`Daily tasks generated for ${generated}/${users.length} users`);
    }
    async sendDailyReminders() {
        this.logger.log('Sending daily WhatsApp reminders...');
        const users = await this.prisma.user.findMany({
            where: { isOnboardingComplete: true, phone: { not: null } },
            select: { id: true, phone: true, fullName: true },
        });
        let sent = 0;
        for (const user of users) {
            try {
                await this.notificationsService.sendDailyTaskReminder(user);
                sent++;
            }
            catch (err) {
                this.logger.error(`WhatsApp reminder failed for user ${user.id}: ${err?.message}`);
            }
        }
        this.logger.log(`Reminders sent to ${sent}/${users.length} users`);
    }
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
                    .sendWhatsApp(streak.user.phone, `😢 Aapka streak break ho gaya! Abhi app kholein aur ek task complete karein — abhi bhi raat baaqi hai! ziadakamao.pk`)
                    .catch(() => null);
            }
        }
        this.logger.log(`Streak check done — ${broken.length} broken streaks found`);
    }
};
exports.TasksScheduler = TasksScheduler;
__decorate([
    (0, schedule_1.Cron)('0 19 * * *', { timeZone: 'UTC' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TasksScheduler.prototype, "generateDailyTasksForAllUsers", null);
__decorate([
    (0, schedule_1.Cron)('0 13 * * *', { timeZone: 'UTC' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TasksScheduler.prototype, "sendDailyReminders", null);
__decorate([
    (0, schedule_1.Cron)('59 18 * * *', { timeZone: 'UTC' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TasksScheduler.prototype, "checkBrokenStreaks", null);
exports.TasksScheduler = TasksScheduler = TasksScheduler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        tasks_service_1.TasksService,
        notifications_service_1.NotificationsService])
], TasksScheduler);
//# sourceMappingURL=tasks.scheduler.js.map