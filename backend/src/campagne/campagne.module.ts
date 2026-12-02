import { Module } from '@nestjs/common';
import { CampagneService } from './campagne.service.js';
import { CampagneController } from './campagne.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Campagne } from './entities/campagne.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([Campagne])],
  controllers: [CampagneController],
  providers: [CampagneService],
})
export class CampagneModule {}
