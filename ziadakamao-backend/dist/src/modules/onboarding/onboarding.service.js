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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnboardingService = void 0;
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_2 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let OnboardingService = class OnboardingService {
    prisma;
    cache;
    constructor(prisma, cache) {
        this.prisma = prisma;
        this.cache = cache;
    }
    async submitOnboarding(userId, dto) {
        const profile = await this.prisma.onboardingProfile.upsert({
            where: { userId },
            create: {
                userId,
                primarySkill: dto.primarySkill,
                additionalSkills: dto.additionalSkills || [],
                jobTitle: dto.jobTitle,
                yearsExperience: dto.yearsExperience,
                companyType: dto.companyType,
                monthlyIncomeTargetPkr: dto.monthlyIncomeTargetPkr,
                freeHoursPerWeek: dto.freeHoursPerWeek,
                riskTolerance: dto.riskTolerance || 'low',
                startupCapitalPkr: dto.startupCapitalPkr || 0,
            },
            update: {
                primarySkill: dto.primarySkill,
                additionalSkills: dto.additionalSkills || [],
                jobTitle: dto.jobTitle,
                yearsExperience: dto.yearsExperience,
                companyType: dto.companyType,
                monthlyIncomeTargetPkr: dto.monthlyIncomeTargetPkr,
                freeHoursPerWeek: dto.freeHoursPerWeek,
                riskTolerance: dto.riskTolerance || 'low',
                startupCapitalPkr: dto.startupCapitalPkr || 0,
            },
        });
        await this.cache.del(`recs:${userId}`);
        return profile;
    }
    async getProfile(userId) {
        const profile = await this.prisma.onboardingProfile.findUnique({
            where: { userId },
        });
        if (!profile)
            throw new common_1.NotFoundException('Onboarding profile not found');
        return profile;
    }
};
exports.OnboardingService = OnboardingService;
exports.OnboardingService = OnboardingService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_2.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, Object])
], OnboardingService);
//# sourceMappingURL=onboarding.service.js.map