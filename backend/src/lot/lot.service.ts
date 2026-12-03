import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Lot } from './entities/lot.entity.js';
import { Campagne } from '../campagne/entities/campagne.entity.js';

@Injectable()
export class LotService {
  constructor(@InjectRepository(Lot) private readonly lotRepository:Repository<Lot>, private readonly dataSource:DataSource){}


  async create(createLotDto: CreateLotDto, campagneId: string) {

    return await this.dataSource.transaction(async (manager) => {
      const lotRepository = manager.getRepository(Lot);
      const campagneRepository = manager.getRepository(Campagne);

      const campagne = await campagneRepository.findOne({
        where:{
          id: campagneId,
        },
        relations:{
          lots:true
        }
      });

      if (!campagne) {
        throw new NotFoundException("Cette campagne n'existe pas");
      }

      const lotExistant = campagne.lots.some(
        (lot) =>
          lot.nom.trim().toLowerCase() ===
          createLotDto.nom.trim().toLowerCase(),
      );

      if (lotExistant) {
        throw new ConflictException(
          'Un lot avec ce nom pour cette campagne existe déjà',
        );
      }

      if (createLotDto.stock <= 0) {
        throw new BadRequestException(
          'Le lot doit avoir un stock supérieur à zéro',
        );
      }

      if (
        createLotDto.probabilite < 0 ||
        createLotDto.probabilite > 100
      ) {
        throw new BadRequestException(
          'La probabilité doit être comprise entre 0 et 100',
        );
      }

      const totalProbabilite = campagne.lots.reduce(
        (total, lot) => total + lot.probabilite,
        0,
      );

      const nouveauTotal = totalProbabilite + createLotDto.probabilite;

      if (nouveauTotal > 100) {
        throw new BadRequestException(
          'La somme des probabilités des lots ne doit pas dépasser 100 %',
        );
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

 
  async findOne(campagneId: string,lotId:string) {
      const lot = await this.lotRepository.findOne({
        where:{
          id:lotId,
          campagne:{
            id:campagneId
          }
        },
        relations:{
          campagne:true,
          participations:true
        }
      });
      if (!lot) {
      throw new NotFoundException(
        "Ce lot n'existe pas dans cette campagne",
      );
    }
      return lot
  }

  async update(
  campagneId: string,
  lotId: string,
  updateLotDto: UpdateLotDto,
) {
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
      throw new NotFoundException(
        "Ce lot n'existe pas dans cette campagne",
      );
    }

    if (updateLotDto.nom !== undefined) {
      const nomExiste = campagne.lots.some(
        (l) =>
          l.id !== lotId &&
          l.nom.trim().toLowerCase() ===
            updateLotDto.nom!.trim().toLowerCase(),
      );

      if (nomExiste) {
        throw new ConflictException(
          'Un autre lot possède déjà ce nom dans cette campagne',
        );
      }
    }

    const nouveauStock = updateLotDto.stock ?? lot.stock;

    if (nouveauStock <= 0) {
      throw new BadRequestException(
        'Le stock doit être supérieur à zéro',
      );
    }

    const nouvelleProbabilite = updateLotDto.probabilite ?? lot.probabilite;

    if (nouvelleProbabilite < 0 || nouvelleProbabilite > 100
    ) {
      throw new BadRequestException(
        'La probabilité doit être comprise entre 0 et 100',
      );
    }

    const nouveauTotal = campagne.lots.reduce(
      (total, l) =>
        total +
        (l.id === lotId ? nouvelleProbabilite : l.probabilite),
      0,
    );

    if (nouveauTotal > 100) {
      throw new BadRequestException(
        'La somme des probabilités des lots ne doit pas dépasser 100 %',
      );
    }

    Object.assign(lot, updateLotDto);

    await lotRepository.save(lot);

    campagne.probabilite_perte = 100 - nouveauTotal;

    await campagneRepository.save(campagne);

    return lot;
  });
  }

  async remove(campagneId: string, lotId: string) {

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
      throw new NotFoundException(
        "Ce lot n'existe pas dans cette campagne",
      );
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
}
