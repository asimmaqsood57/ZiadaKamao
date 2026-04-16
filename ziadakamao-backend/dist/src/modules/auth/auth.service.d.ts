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
            email: string;
            referralCode: string | null;
            phone: string | null;
            fullName: string;
            subscriptionTier: import("@prisma/client").$Enums.SubscriptionTier;
            isEmailVerified: boolean;
            isOnboardingComplete: boolean;
            avatarUrl: string | null;
            city: string | null;
            isPublicProfile: boolean;
            createdAt: Date;
        };
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
            referralCode: string | null;
            phone: string | null;
            fullName: string;
            subscriptionTier: import("@prisma/client").$Enums.SubscriptionTier;
            subscriptionExpiresAt: Date | null;
            isEmailVerified: boolean;
            isOnboardingComplete: boolean;
            avatarUrl: string | null;
            city: string | null;
            isPublicProfile: boolean;
            referredBy: string | null;
            createdAt: Date;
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
