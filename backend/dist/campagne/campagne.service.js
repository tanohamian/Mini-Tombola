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
import { DataSource, Repository } from 'typeorm';
import { Campagne } from './entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
let CampagneService = class CampagneService {
    campagneRepository;
    dataSource;
    constructor(campagneRepository, dataSource) {
        this.campagneRepository = campagneRepository;
        this.dataSource = dataSource;
    }
    async create(createCampagneDto) {
        if (createCampagneDto.lots.length === 0) {
            throw new BadRequestException("Au moins un lot pour la création d'une campagne");
        }
        const nomMots = createCampagneDto.lots.map((lot) => lot.nom.trim().toLowerCase());
        if (new Set(nomMots).size !== nomMots.length) {
            throw new BadRequestException('Deux lots ne peuvent pas avoir le même nom');
        }
        if (createCampagneDto.lots.some(lot => lot.probabilite < 0 || lot.probabilite > 100)) {
            throw new BadRequestException('Chaque probabilité doit être comprise entre 0 et 100');
        }
        if (createCampagneDto.lots.some(lot => lot.stock <= 0)) {
            throw new BadRequestException('Chaque lot doit avoir un stock supérieur à zéro');
        }
        const totalProbabilite = createCampagneDto.lots.reduce((total, lot) => total + lot.probabilite, 0);
        if (totalProbabilite > 100) {
            throw new BadRequestException('La somme des probabilités dépasse 100 %');
        }
        if (createCampagneDto.lots.some(lot => lot.stock <= 0)) {
            throw new BadRequestException('Le stock de chaque lot doit être supérieur à zéro');
        }
        const probabilitePerte = 100 - totalProbabilite;
        if (createCampagneDto.date_fin <= createCampagneDto.date_debut) {
            throw new BadRequestException('La date de fin doit être supérieure à la date de début');
        }
        return await this.dataSource.transaction(async (manager) => {
            const campagneExistante = await manager.findOne(Campagne, {
                where: {
                    titre: createCampagneDto.titre,
                    date_debut: createCampagneDto.date_debut,
                    date_fin: createCampagneDto.date_fin
                }
            });
            if (campagneExistante) {
                throw new ConflictException('Une campagne portant ce titre existe déjà sur cette période');
            }
            const nouvelleCampagne = await manager.save(manager.create(Campagne, {
                titre: createCampagneDto.titre,
                date_debut: createCampagneDto.date_debut,
                date_fin: createCampagneDto.date_fin,
                probabilite_perte: probabilitePerte
            }));
            await manager.save(createCampagneDto.lots.map(lot => manager.create(Lot, {
                ...lot,
                campagne: nouvelleCampagne
            })));
            return await manager.findOne(Campagne, {
                where: {
                    id: nouvelleCampagne.id
                },
                relations: {
                    lots: true,
                    participations: true
                }
            });
        });
    }
    async findAll() {
        const campagnes = await this.campagneRepository.find({
            relations: {
                participations: true,
            },
        });
        return campagnes.map((campagne) => ({
            id: campagne.id,
            titre: campagne.titre,
            date_debut: campagne.date_debut,
            date_fin: campagne.date_fin,
            nombre_participations: campagne.participations.length,
        }));
    }
    async findOne(id) {
        const campagne = await this.campagneRepository.findOne({
            where: {
                id: id
            },
            relations: {
                lots: true,
                participations: true
            }
        });
        if (!campagne) {
            throw new NotFoundException("cette campagne n'existe pas");
        }
        return campagne;
    }
    async update(id, updateCampagneDto) {
        const campagne = await this.campagneRepository.findOne({
            where: {
                id: id
            },
            relations: {
                lots: true,
                participations: true
            }
        });
        if (!campagne) {
            throw new NotFoundException("cette campagne n'existe pas");
        }
        const dateDebut = updateCampagneDto.date_debut ?? campagne.date_debut;
        const dateFin = updateCampagneDto.date_fin ?? campagne.date_fin;
        if (dateFin <= dateDebut) {
            throw new BadRequestException('La date de fin doit être supérieure à la date de début');
        }
        Object.assign(campagne, updateCampagneDto);
        await this.campagneRepository.save(campagne);
        return campagne;
    }
    async remove(id) {
        const campagne = await this.campagneRepository.findOne({
            where: {
                id: id
            },
            relations: {
                lots: true,
                participations: true
            }
        });
        if (!campagne) {
            throw new NotFoundException("cette campagne n'existe pas");
        }
        await this.campagneRepository.softRemove(campagne);
        return { message: 'campagne supprimée' };
    }
    async statistique(id) {
        const campagne = await this.campagneRepository.findOne({
            where: {
                id: id
            },
            relations: {
                lots: true,
                participations: {
                    lot: true
                }
            }
        });
        if (!campagne) {
            throw new NotFoundException("cette campagne n'existe pas");
        }
        const nombre_participation = campagne.participations.length;
        const nombre_gain = campagne.participations.filter(partcip => partcip.lot !== null).length;
        const stock_restant = campagne.lots.map(lot => {
            return {
                nom: lot.nom,
                stock_restant: lot.stock
            };
        });
        return {
            participation: nombre_participation,
            gain: nombre_gain,
            stock_restant
        };
    }
};
CampagneService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Campagne)),
    __metadata("design:paramtypes", [Repository,
        DataSource])
], CampagneService);
export { CampagneService };
//# sourceMappingURL=campagne.service.js.map