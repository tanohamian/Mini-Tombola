import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lot } from './entities/lot.entity.js';

@Injectable()
export class LotService {
  constructor(@InjectRepository(Lot) private readonly lotRepository:Repository<Lot>){}
  async create(createLotDto: CreateLotDto,campagneId:string) {
    const lotExistant = await this.lotRepository.findOne({
      where:{
        nom:createLotDto.nom,
        campagne:{
          id:campagneId
        }
      }
    })

    if(lotExistant){
      throw new ConflictException("un lot avec ce nom pour cette campagne existe déja")
    }

  }

  findAll(campagneId:string) {
    return `This action returns all lot`;
  }

  findOne(campagneId: string,lotId:string) {
    return `This action returns a  lot`;
  }

  async update(campagneId: string, lotId:string, updateLotDto: UpdateLotDto) {
    const lot = await this.lotRepository.findOne({
      where:{
        id:lotId,
        campagne:{
          id:campagneId
        }
      }
    })
    if(!lot){
      throw new NotFoundException("le lot ou campagne inexistant")
    }
    return `This action updates a #${campagneId} lot`;
  }

  remove(campagneId: string,lotId:string) {
    return `This action removes alot`;
  }
}
