import { Module } from '@nestjs/common';
import { ParticipationService } from './participation.service.js';
import { ParticipationController } from './participation.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Participation } from './entities/participation.entity.js';
import { Campagne } from '../campagne/entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([Participation,Campagne,Lot])],
  controllers: [ParticipationController],
  providers: [ParticipationService],
})
export class ParticipationModule {}
