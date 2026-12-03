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
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LotService } from './lot.service.js';
import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
let LotController = class LotController {
    lotService;
    constructor(lotService) {
        this.lotService = lotService;
    }
    create(createLotDto) {
        return this.lotService.create(createLotDto);
    }
    findAll() {
        return this.lotService.findAll();
    }
    findOne(id) {
        return this.lotService.findOne(id);
    }
    update(campagneId, lotId, updateLotDto) {
        return this.lotService.update(campagneId, lotId, updateLotDto);
    }
    remove(id) {
        return this.lotService.remove(+id);
    }
};
__decorate([
    Post(':campagneId/lots'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateLotDto]),
    __metadata("design:returntype", void 0)
], LotController.prototype, "create", null);
__decorate([
    Get(':campagneId/lots'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LotController.prototype, "findAll", null);
__decorate([
    Get(':campagneId/lots/:lotId'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LotController.prototype, "findOne", null);
__decorate([
    Patch(':campagneId/lots/:lotId'),
    __param(0, Param('campagneId')),
    __param(1, Param('lotId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, UpdateLotDto]),
    __metadata("design:returntype", void 0)
], LotController.prototype, "update", null);
__decorate([
    Delete(':campagneId/lots/:lotId'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LotController.prototype, "remove", null);
LotController = __decorate([
    Controller('campagnes'),
    __metadata("design:paramtypes", [LotService])
], LotController);
export { LotController };
//# sourceMappingURL=lot.controller.js.map