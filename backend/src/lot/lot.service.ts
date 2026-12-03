import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lot } from './entities/lot.entity.js';

@Injectable()
export class LotService {
  constructor(@InjectRepository(Lot) private readonly lotRepository:Repository<Lot>){}
  create(createLotDto: CreateLotDto) {
    return 'This action adds a new lot';
  }

  findAll() {
    return `This action returns all lot`;
  }

  findOne(id: number) {
    return `This action returns a #${id} lot`;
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

  remove(id: number) {
    return `This action removes a #${id} lot`;
  }
}
