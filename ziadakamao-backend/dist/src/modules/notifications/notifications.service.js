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
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const whatsapp_service_1 = require("./whatsapp/whatsapp.service");
const prisma_service_1 = require("../../prisma/prisma.service");
let NotificationsService = class NotificationsService {
    whatsApp;
    prisma;
    constructor(whatsApp, prisma) {
        this.whatsApp = whatsApp;
        this.prisma = prisma;
    }
    async sendWhatsApp(phone, message) {
        return this.whatsApp.sendMessage(phone, message);
    }
    async sendDailyTaskReminder(user) {
        if (!user.phone)
            return;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tasks = await this.prisma.dailyTask.findMany({
            where: { userId: user.id, taskDate: today },
        });
        const completedCount = tasks.filter((t) => t.isCompleted).length;
        const totalCount = tasks.length;
        if (totalCount === 0)
            return;
        if (completedCount === totalCount)
            return;
        const firstName = user.fullName.split(' ')[0];
        const message = totalCount > 0
            ? `📱 ${firstName}, aaj ke ${totalCount - completedCount} tasks baaki hain! Abhi complete karein aur apna streak bachayein 🔥 ziadakamao.pk`
            : `📱 ${firstName}, aaj ke tasks ready hain! Abhi kholein aur apna future banayein 💪 ziadakamao.pk`;
        await this.whatsApp.sendMessage(user.phone, message);
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [whatsapp_service_1.WhatsAppService,
        prisma_service_1.PrismaService])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map