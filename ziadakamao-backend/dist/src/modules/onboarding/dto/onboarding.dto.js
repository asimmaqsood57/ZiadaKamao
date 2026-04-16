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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnboardingDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const client_1 = require("@prisma/client");
class OnboardingDto {
    primarySkill;
    additionalSkills;
    jobTitle;
    yearsExperience;
    companyType;
    monthlyIncomeTargetPkr;
    freeHoursPerWeek;
    riskTolerance;
    startupCapitalPkr;
}
exports.OnboardingDto = OnboardingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.PrimarySkill }),
    (0, class_validator_1.IsEnum)(client_1.PrimarySkill),
    __metadata("design:type", String)
], OnboardingDto.prototype, "primarySkill", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.ArrayMaxSize)(5),
    __metadata("design:type", Array)
], OnboardingDto.prototype, "additionalSkills", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Finance Manager' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], OnboardingDto.prototype, "jobTitle", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 5 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(50),
    __metadata("design:type", Number)
], OnboardingDto.prototype, "yearsExperience", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'FMCG' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], OnboardingDto.prototype, "companyType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 50000, description: 'Monthly income target in PKR (10000–1000000)' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(10000),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], OnboardingDto.prototype, "monthlyIncomeTargetPkr", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 8, description: 'Free hours per week (2–40)' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(2),
    (0, class_validator_1.Max)(40),
    __metadata("design:type", Number)
], OnboardingDto.prototype, "freeHoursPerWeek", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.RiskTolerance, default: 'low' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.RiskTolerance),
    __metadata("design:type", String)
], OnboardingDto.prototype, "riskTolerance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 10000, description: 'Available startup capital in PKR' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], OnboardingDto.prototype, "startupCapitalPkr", void 0);
//# sourceMappingURL=onboarding.dto.js.map