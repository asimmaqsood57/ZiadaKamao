import { ConfigService } from '@nestjs/config';
export declare class WhatsAppService {
    private readonly configService;
    private readonly logger;
    constructor(configService: ConfigService);
    sendMessage(phone: string, message: string): Promise<boolean>;
}
