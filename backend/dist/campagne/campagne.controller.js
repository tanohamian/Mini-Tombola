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
import { CampagneService } from './campagne.service.js';
import { CreateCampagneDto } from './dto/create-campagne.dto.js';
import { UpdateCampagneDto } from './dto/update-campagne.dto.js';
let CampagneController = class CampagneController {
    campagneService;
    constructor(campagneService) {
        this.campagneService = campagneService;
    }
    create(createCampagneDto) {
        return this.campagneService.create(createCampagneDto);
    }
    findAll() {
        return this.campagneService.findAll();
    }
    findOne(id) {
        return this.campagneService.findOne(id);
    }
    statistique(id) {
        return this.campagneService.statistique(id);
    }
    update(id, updateCampagneDto) {
        return this.campagneService.update(id, updateCampagneDto);
    }
    remove(id) {
        return this.campagneService.remove(id);
    }
};
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCampagneDto]),
    __metadata("design:returntype", void 0)
], CampagneController.prototype, "create", null);
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CampagneController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CampagneController.prototype, "findOne", null);
__decorate([
    Get(':id/statitiques'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CampagneController.prototype, "statistique", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateCampagneDto]),
    __metadata("design:returntype", void 0)
], CampagneController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CampagneController.prototype, "remove", null);
CampagneController = __decorate([
    Controller('campagnes'),
    __metadata("design:paramtypes", [CampagneService])
], CampagneController);
export { CampagneController };
//# sourceMappingURL=campagne.controller.js.map