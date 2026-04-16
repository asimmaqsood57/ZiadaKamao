import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../../prisma/prisma.service';
import { JwtPayload } from '../../../common/types';
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly configService;
    private readonly prisma;
    constructor(configService: ConfigService, prisma: PrismaService);
    validate(payload: JwtPayload): Promise<{
        id: string;
        email: string;
        phone: string | null;
        fullName: string;
        subscriptionTier: import("@prisma/client").$Enums.SubscriptionTier;
        isEmailVerified: boolean;
        isOnboardingComplete: boolean;
        avatarUrl: string | null;
        city: string | null;
        isPublicProfile: boolean;
    }>;
}
export {};
