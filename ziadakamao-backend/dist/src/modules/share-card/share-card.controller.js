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
exports.ShareCardController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const share_card_service_1 = require("./share-card.service");
const share_card_dto_1 = require("./dto/share-card.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
let ShareCardController = class ShareCardController {
    shareCardService;
    constructor(shareCardService) {
        this.shareCardService = shareCardService;
    }
    getMyCard(userId) {
        return this.shareCardService.getMyCard(userId);
    }
    getPublicCard(userId, req) {
        return this.shareCardService.getPublicCard(userId, req);
    }
    trackShare(userId, dto) {
        return this.shareCardService.trackShare(userId, dto.platform);
    }
};
exports.ShareCardController = ShareCardController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Generate share card data for current user' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShareCardController.prototype, "getMyCard", null);
__decorate([
    (0, common_1.Get)('public/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Public — view shared card (no auth required)' }),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ShareCardController.prototype, "getPublicCard", null);
__decorate([
    (0, common_1.Post)('track'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Track share event (platform: whatsapp|linkedin|instagram|copy)' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, share_card_dto_1.TrackShareDto]),
    __metadata("design:returntype", void 0)
], ShareCardController.prototype, "trackShare", null);
exports.ShareCardController = ShareCardController = __decorate([
    (0, swagger_1.ApiTags)('Share Card'),
    (0, common_1.Controller)('share-card'),
    __metadata("design:paramtypes", [share_card_service_1.ShareCardService])
], ShareCardController);
//# sourceMappingURL=share-card.controller.js.map