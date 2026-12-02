import { Module } from '@nestjs/common';
import { CampagneService } from './campagne.service.js';
import { CampagneController } from './campagne.controller.js';

@Module({
  controllers: [CampagneController],
  providers: [CampagneService],
})
export class CampagneModule {}
