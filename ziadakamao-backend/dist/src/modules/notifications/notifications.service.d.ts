import { WhatsAppService } from './whatsapp/whatsapp.service';
import { PrismaService } from '../../prisma/prisma.service';
export declare class NotificationsService {
    private readonly whatsApp;
    private readonly prisma;
    constructor(whatsApp: WhatsAppService, prisma: PrismaService);
    sendWhatsApp(phone: string, message: string): Promise<boolean>;
    sendDailyTaskReminder(user: {
        id: string;
        phone: string | null;
        fullName: string;
    }): Promise<void>;
}
