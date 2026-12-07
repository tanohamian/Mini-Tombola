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
import { And, DataSource, LessThan, MoreThan, MoreThanOrEqual, Repository } from 'typeorm';
import { Participation } from './entities/participation.entity.js';
import { Campagne } from '../campagne/entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
let ParticipationService = class ParticipationService {
    participationRepository;
    campagneRepository;
    lotRepository;
    dataSource;
    constructor(participationRepository, campagneRepository, lotRepository, dataSource) {
        this.participationRepository = participationRepository;
        this.campagneRepository = campagneRepository;
        this.lotRepository = lotRepository;
        this.dataSource = dataSource;
    }
    async create(createParticipationDto, campagneId) {
        return await this.dataSource.transaction(async (manager) => {
            const participationRepository = manager.getRepository(Participation);
            const campagneRepository = manager.getRepository(Campagne);
            const lotRepository = manager.getRepository(Lot);
            const campagne = await campagneRepository.findOne({
                where: {
                    id: campagneId
                },
                relations: {
                    participations: true
                }
            });
            if (!campagne) {
                throw new NotFoundException("Cette campagne n'existe pas");
            }
            const maintenant = new Date();
            if (maintenant < campagne.date_debut || maintenant >= campagne.date_fin) {
                throw new BadRequestException("Cette campagne n'est pas active");
            }
            const debutJournee = new Date(maintenant);
            debutJournee.setUTCHours(0, 0, 0, 0);
            const finJournee = new Date(debutJournee);
            finJournee.setUTCDate(finJournee.getUTCDate() + 1);
            const participationExist = await participationRepository.findOne({
                where: {
                    numero_participant: createParticipationDto.numero_participant,
                    date_participation: And(MoreThanOrEqual(debutJournee), LessThan(finJournee)),
                    campagne: {
                        id: campagneId
                    }
                }
            });
            if (participationExist) {
                throw new ConflictException("Vous avez déja participé à cette campagne aujourd'hui");
            }
            const lotsDisponibles = await lotRepository.find({
                where: {
                    campagne: {
                        id: campagneId
                    },
                    stock: MoreThan(0)
                }
            });
            if (lotsDisponibles.length === 0) {
                throw new NotFoundException("Aucun lot disponible dans cette campagne");
            }
            const probabiliteTotal = lotsDisponibles.reduce((total, lot) => total + lot.probabilite, 0);
            if (probabiliteTotal > 100) {
                throw new BadRequestException("La somme des probabilités dépasse 100 %.");
            }
            const nombreAleatoire = Math.random() * 100;
            let limite = 0;
            let lotGagne = null;
            for (const lot of lotsDisponibles) {
                const limiteSuperieure = limite + lot.probabilite;
                if (nombreAleatoire >= limite &&
                    nombreAleatoire < limiteSuperieure) {
                    lotGagne = lot;
                    break;
                }
                limite = limiteSuperieure;
            }
            if (lotGagne) {
                const resultat = await lotRepository.update({
                    id: lotGagne.id,
                    stock: MoreThan(0)
                }, {
                    stock: () => 'stock - 1'
                });
                if (resultat.affected === 0) {
                    throw new ConflictException("Ce lot n'est malheureusement plus disponible.");
                }
            }
            let nouvelleParticipation;
            const participantsJour = await participationRepository.find({
                where: {
                    date_participation: maintenant,
                    campagne: {
                        id: campagneId
                    }
                }
            });
            if (participantsJour.length == 9) {
                nouvelleParticipation = participationRepository.create({
                    nom_participant: createParticipationDto.nom_participant,
                    numero_participant: createParticipationDto.numero_participant,
                    date_participation: maintenant,
                    campagne,
                    lot: ,
                });
            }
            nouvelleParticipation = participationRepository.create({
                nom_participant: createParticipationDto.nom_participant,
                numero_participant: createParticipationDto.numero_participant,
                date_participation: maintenant,
                campagne,
                lot: lotGagne,
            });
            await participationRepository.save(nouvelleParticipation);
            const lotsRestants = await lotRepository.find({
                where: {
                    campagne: { id: campagneId },
                    stock: MoreThan(0),
                },
            });
            const nouvelleProbabiliteTotal = lotsRestants.reduce((total, lot) => total + lot.probabilite, 0);
            const nouvelleProbabilitePerte = 100 - nouvelleProbabiliteTotal;
            await campagneRepository.update(campagneId, {
                probabilite_perte: nouvelleProbabilitePerte,
            });
            return {
                id: nouvelleParticipation.id,
                nom_participant: nouvelleParticipation.nom_participant,
                lot: lotGagne ? {
                    nom: lotGagne.nom
                } : null
            };
        });
    }
    findAll() {
        return `This action returns all participation`;
    }
    findOne(id) {
        return `This action returns a #${id} participation`;
    }
    update(id, updateParticipationDto) {
        return `This action updates a #${id} participation`;
    }
    remove(id) {
        return `This action removes a #${id} participation`;
    }
};
ParticipationService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Participation)),
    __param(1, InjectRepository(Campagne)),
    __param(2, InjectRepository(Lot)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository,
        DataSource])
], ParticipationService);
export { ParticipationService };
//# sourceMappingURL=participation.service.js.map