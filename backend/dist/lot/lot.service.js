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
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Lot } from './entities/lot.entity.js';
import { Campagne } from '../campagne/entities/campagne.entity.js';
let LotService = class LotService {
    lotRepository;
    dataSource;
    constructor(lotRepository, dataSource) {
        this.lotRepository = lotRepository;
        this.dataSource = dataSource;
    }
    async create(createLotDto, campagneId) {
        return await this.dataSource.transaction(async (manager) => {
            const lotRepository = manager.getRepository(Lot);
            const campagneRepository = manager.getRepository(Campagne);
            const campagne = await campagneRepository.findOne({
                where: {
                    id: campagneId,
                },
                relations: {
                    lots: true
                }
            });
            if (!campagne) {
                throw new NotFoundException("Cette campagne n'existe pas");
            }
            const lotExistant = campagne.lots.some((lot) => lot.nom.trim().toLowerCase() ===
                createLotDto.nom.trim().toLowerCase());
            if (lotExistant) {
                throw new ConflictException('Un lot avec ce nom pour cette campagne existe déjà');
            }
            if (createLotDto.stock <= 0) {
                throw new BadRequestException('Le lot doit avoir un stock supérieur à zéro');
            }
            if (createLotDto.probabilite < 0 ||
                createLotDto.probabilite > 100) {
                throw new BadRequestException('La probabilité doit être comprise entre 0 et 100');
            }
            const totalProbabilite = campagne.lots.reduce((total, lot) => total + lot.probabilite, 0);
            const nouveauTotal = totalProbabilite + createLotDto.probabilite;
            if (nouveauTotal > 100) {
                throw new BadRequestException('La somme des probabilités des lots ne doit pas dépasser 100 %');
            }
            const nouveauLot = lotRepository.create({
                ...createLotDto,
                campagne,
            });
            await lotRepository.save(nouveauLot);
            await campagneRepository.update(campagneId, {
                probabilite_perte: 100 - nouveauTotal,
            });
            return nouveauLot;
        });
    }
    async findOne(campagneId, lotId) {
        const lot = await this.lotRepository.findOne({
            where: {
                id: lotId,
                campagne: {
                    id: campagneId
                }
            },
            relations: {
                campagne: true,
                participations: true
            }
        });
        if (!lot) {
            throw new NotFoundException("Ce lot n'existe pas dans cette campagne");
        }
        return lot;
    }
    async update(campagneId, lotId, updateLotDto) {
        return await this.dataSource.transaction(async (manager) => {
            const lotRepository = manager.getRepository(Lot);
            const campagneRepository = manager.getRepository(Campagne);
            const campagne = await campagneRepository.findOne({
                where: { id: campagneId },
                relations: { lots: true },
            });
            if (!campagne) {
                throw new NotFoundException("Cette campagne n'existe pas");
            }
            const lot = campagne.lots.find((l) => l.id === lotId);
            if (!lot) {
                throw new NotFoundException("Ce lot n'existe pas dans cette campagne");
            }
            if (updateLotDto.nom !== undefined) {
                const nomExiste = campagne.lots.some((l) => l.id !== lotId &&
                    l.nom.trim().toLowerCase() ===
                        updateLotDto.nom.trim().toLowerCase());
                if (nomExiste) {
                    throw new ConflictException('Un autre lot possède déjà ce nom dans cette campagne');
                }
            }
            const nouveauStock = updateLotDto.stock ?? lot.stock;
            if (nouveauStock <= 0) {
                throw new BadRequestException('Le stock doit être supérieur à zéro');
            }
            const nouvelleProbabilite = updateLotDto.probabilite ?? lot.probabilite;
            if (nouvelleProbabilite < 0 || nouvelleProbabilite > 100) {
                throw new BadRequestException('La probabilité doit être comprise entre 0 et 100');
            }
            const nouveauTotal = campagne.lots.reduce((total, l) => total +
                (l.id === lotId ? nouvelleProbabilite : l.probabilite), 0);
            if (nouveauTotal > 100) {
                throw new BadRequestException('La somme des probabilités des lots ne doit pas dépasser 100 %');
            }
            Object.assign(lot, updateLotDto);
            await lotRepository.save(lot);
            campagne.probabilite_perte = 100 - nouveauTotal;
            await campagneRepository.save(campagne);
            return lot;
        });
    }
    async remove(campagneId, lotId) {
        return await this.dataSource.transaction(async (manager) => {
            const lotRepository = manager.getRepository(Lot);
            const campagneRepository = manager.getRepository(Campagne);
            const campagne = await campagneRepository.findOne({
                where: { id: campagneId },
                relations: { lots: true },
            });
            if (!campagne) {
                throw new NotFoundException("Cette campagne n'existe pas");
            }
            const lot = campagne.lots.find((l) => l.id === lotId);
            if (!lot) {
                throw new NotFoundException("Ce lot n'existe pas dans cette campagne");
            }
            await lotRepository.softRemove(lot);
            const totalProbabilite = campagne.lots
                .filter((l) => l.id !== lotId)
                .reduce((total, l) => total + l.probabilite, 0);
            campagne.probabilite_perte = 100 - totalProbabilite;
            await campagneRepository.save(campagne);
            return { message: 'Lot supprimé avec succès' };
        });
    }
};
LotService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Lot)),
    __metadata("design:paramtypes", [Repository, DataSource])
], LotService);
export { LotService };
//# sourceMappingURL=lot.service.js.map