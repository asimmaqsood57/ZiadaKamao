"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const schedule_1 = require("@nestjs/schedule");
const cache_manager_1 = require("@nestjs/cache-manager");
const Joi = __importStar(require("joi"));
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const onboarding_module_1 = require("./modules/onboarding/onboarding.module");
const recommendations_module_1 = require("./modules/recommendations/recommendations.module");
const tasks_module_1 = require("./modules/tasks/tasks.module");
const streaks_module_1 = require("./modules/streaks/streaks.module");
const income_module_1 = require("./modules/income/income.module");
const share_card_module_1 = require("./modules/share-card/share-card.module");
const community_module_1 = require("./modules/community/community.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const analytics_module_1 = require("./modules/analytics/analytics.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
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
            cache_manager_1.CacheModule.register({
                isGlobal: true,
                ttl: 60 * 60 * 1000,
            }),
            schedule_1.ScheduleModule.forRoot(),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            onboarding_module_1.OnboardingModule,
            recommendations_module_1.RecommendationsModule,
            tasks_module_1.TasksModule,
            streaks_module_1.StreaksModule,
            income_module_1.IncomeModule,
            share_card_module_1.ShareCardModule,
            community_module_1.CommunityModule,
            notifications_module_1.NotificationsModule,
            analytics_module_1.AnalyticsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map