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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lot } from './entities/lot.entity.js';
let LotService = class LotService {
    lotRepository;
    constructor(lotRepository) {
        this.lotRepository = lotRepository;
    }
    create(createLotDto) {
        return 'This action adds a new lot';
    }
    findAll() {
        return `This action returns all lot`;
    }
    findOne(id) {
        return `This action returns a #${id} lot`;
    }
    async update(campagneId, lotId, updateLotDto) {
        const lot = await this.lotRepository.findOne({
            where: {
                id: lotId,
                campagne: {
                    id: campagneId
                }
            }
        });
        if (!lot) {
            throw new NotFoundException("le lot ou campagne inexistant");
        }
        return `This action updates a #${campagneId} lot`;
    }
    remove(id) {
        return `This action removes a #${id} lot`;
    }
};
LotService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Lot)),
    __metadata("design:paramtypes", [Repository])
], LotService);
export { LotService };
//# sourceMappingURL=lot.service.js.map