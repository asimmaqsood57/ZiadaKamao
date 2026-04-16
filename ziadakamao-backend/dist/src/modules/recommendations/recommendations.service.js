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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecommendationsService = void 0;
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
const sdk_1 = __importDefault(require("@anthropic-ai/sdk"));
const prisma_service_1 = require("../../prisma/prisma.service");
const recommendation_prompt_1 = require("./ai/recommendation.prompt");
const action_plan_prompt_1 = require("./ai/action-plan.prompt");
let RecommendationsService = class RecommendationsService {
    prisma;
    cache;
    anthropic;
    constructor(prisma, cache) {
        this.prisma = prisma;
        this.cache = cache;
        this.anthropic = new sdk_1.default({
            apiKey: process.env.ANTHROPIC_API_KEY,
        });
    }
    async getRecommendations(userId) {
        const cacheKey = `recs:${userId}`;
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        return this.generate(userId, cacheKey);
    }
    async forceGenerate(userId, subscriptionTier) {
        if (subscriptionTier === 'free') {
            const existing = await this.prisma.recommendation.findMany({ where: { userId } });
            if (existing.length > 0) {
                throw new common_1.ForbiddenException('Free tier cannot regenerate recommendations');
            }
        }
        const cacheKey = `recs:${userId}`;
        await this.cache.del(cacheKey);
        return this.generate(userId, cacheKey);
    }
    async chooseRecommendation(userId, recommendationId) {
        const recommendation = await this.prisma.recommendation.findFirst({
            where: { id: recommendationId, userId },
            include: { incomeStream: true },
        });
        if (!recommendation)
            throw new common_1.NotFoundException('Recommendation not found');
        await this.prisma.recommendation.updateMany({
            where: { userId, isChosen: true },
            data: { isChosen: false, chosenAt: null },
        });
        const chosen = await this.prisma.recommendation.update({
            where: { id: recommendationId },
            data: { isChosen: true, chosenAt: new Date() },
            include: { incomeStream: true },
        });
        const profile = await this.prisma.onboardingProfile.findUnique({ where: { userId } });
        if (!profile)
            throw new common_1.BadRequestException('Onboarding profile not found');
        const planPrompt = (0, action_plan_prompt_1.buildActionPlanPrompt)(profile, chosen.incomeStream);
        const planMessage = await this.anthropic.messages.create({
            model: 'claude-sonnet-4-5',
            max_tokens: 4000,
            messages: [{ role: 'user', content: planPrompt }],
        });
        const planContent = planMessage.content[0];
        if (planContent.type !== 'text')
            throw new Error('Unexpected AI response type');
        let actionPlan;
        try {
            actionPlan = JSON.parse(planContent.text);
        }
        catch {
            throw new Error('AI returned invalid JSON for action plan');
        }
        await this.prisma.$transaction([
            this.prisma.recommendation.update({
                where: { id: recommendationId },
                data: { actionPlan },
            }),
            this.prisma.user.update({
                where: { id: userId },
                data: { isOnboardingComplete: true },
            }),
        ]);
        return { ...chosen, actionPlan };
    }
    async getActionPlan(userId, recommendationId) {
        const recommendation = await this.prisma.recommendation.findFirst({
            where: { id: recommendationId, userId },
            include: { incomeStream: true },
        });
        if (!recommendation)
            throw new common_1.NotFoundException('Recommendation not found');
        return recommendation;
    }
    async generate(userId, cacheKey) {
        const profile = await this.prisma.onboardingProfile.findUnique({ where: { userId } });
        if (!profile)
            throw new common_1.BadRequestException('Complete onboarding first');
        const streams = await this.prisma.incomeStream.findMany({ where: { isActive: true } });
        const filtered = streams.filter((s) => s.minHoursPerWeek <= profile.freeHoursPerWeek &&
            s.startupCostPkr <= profile.startupCapitalPkr + 5000);
        const prompt = (0, recommendation_prompt_1.buildRecommendationPrompt)(profile, filtered.length > 0 ? filtered : streams);
        const message = await this.anthropic.messages.create({
            model: 'claude-sonnet-4-5',
            max_tokens: 2000,
            messages: [{ role: 'user', content: prompt }],
        });
        const content = message.content[0];
        if (content.type !== 'text')
            throw new Error('Unexpected AI response type');
        let aiResult;
        try {
            aiResult = JSON.parse(content.text);
        }
        catch {
            throw new Error('AI returned invalid JSON for recommendations');
        }
        await this.prisma.recommendation.deleteMany({ where: { userId } });
        const available = filtered.length > 0 ? filtered : streams;
        const saved = await Promise.all(aiResult.recommendations.slice(0, 3).map(async (rec, index) => {
            const stream = available.find((s) => s.name === rec.incomeStreamName) || available[index % available.length];
            return this.prisma.recommendation.create({
                data: {
                    userId,
                    incomeStreamId: stream.id,
                    matchScore: rec.matchScore || 70,
                    personalizedReason: rec.personalizedReason || '',
                    actionPlan: {},
                    rank: index + 1,
                },
                include: { incomeStream: true },
            });
        }));
        const ttl = this.getCacheTtl(profile.startupCapitalPkr);
        await this.cache.set(cacheKey, saved, ttl);
        return saved;
    }
    getCacheTtl(_capital) {
        return 30 * 24 * 60 * 60 * 1000;
    }
};
exports.RecommendationsService = RecommendationsService;
exports.RecommendationsService = RecommendationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, Object])
], RecommendationsService);
//# sourceMappingURL=recommendations.service.js.map