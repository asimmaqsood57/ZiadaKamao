import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { CacheModule } from '@nestjs/cache-manager';
import * as Joi from 'joi';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { OnboardingModule } from './modules/onboarding/onboarding.module';
import { RecommendationsModule } from './modules/recommendations/recommendations.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { StreaksModule } from './modules/streaks/streaks.module';
import { IncomeModule } from './modules/income/income.module';
import { ShareCardModule } from './modules/share-card/share-card.module';
import { CommunityModule } from './modules/community/community.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
        PORT: Joi.number().default(3000),
        DATABASE_URL: Joi.string().required(),
        JWT_SECRET: Joi.string().min(32).required(),
        JWT_EXPIRY: Joi.string().default('15m'),
        JWT_REFRESH_SECRET: Joi.string().min(32).required(),
        JWT_REFRESH_EXPIRY: Joi.string().default('7d'),
        ANTHROPIC_API_KEY: Joi.string().required(),
        REDIS_URL: Joi.string().default('redis://localhost:6379'),
        FRONTEND_URL: Joi.string().default('http://localhost:3001'),
        WHATSAPP_TOKEN: Joi.string().optional(),
        WHATSAPP_PHONE_ID: Joi.string().optional(),
        WHATSAPP_VERIFY_TOKEN: Joi.string().optional(),
      }),
    }),
    CacheModule.register({
      isGlobal: true,
      ttl: 60 * 60 * 1000, // 1 hour default
    }),
    ScheduleModule.forRoot(),
    PrismaModule,
    AuthModule,
    UsersModule,
    OnboardingModule,
    RecommendationsModule,
    TasksModule,
    StreaksModule,
    IncomeModule,
    ShareCardModule,
    CommunityModule,
    NotificationsModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
