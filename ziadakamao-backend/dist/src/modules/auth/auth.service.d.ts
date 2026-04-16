import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    private readonly configService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            createdAt: Date;
            email: string;
            fullName: string;
            phone: string | null;
            referralCode: string | null;
            subscriptionTier: import("@prisma/client").$Enums.SubscriptionTier;
            isEmailVerified: boolean;
            isOnboardingComplete: boolean;
            avatarUrl: string | null;
            city: string | null;
            isPublicProfile: boolean;
        };
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            createdAt: Date;
            email: string;
            fullName: string;
            phone: string | null;
            referralCode: string | null;
            subscriptionTier: import("@prisma/client").$Enums.SubscriptionTier;
            subscriptionExpiresAt: Date | null;
            isEmailVerified: boolean;
            isOnboardingComplete: boolean;
            avatarUrl: string | null;
            city: string | null;
            isPublicProfile: boolean;
            referredBy: string | null;
            updatedAt: Date;
        };
    }>;
    refreshTokens(userId: string, refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
    private generateTokens;
    private updateRefreshToken;
}
