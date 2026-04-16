import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    refresh(user: any, _dto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
}
