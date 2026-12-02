import { Module } from '@nestjs/common';
import { ParticipationService } from './participation.service.js';
import { ParticipationController } from './participation.controller.js';

@Module({
  controllers: [ParticipationController],
  providers: [ParticipationService],
})
export class ParticipationModule {}
