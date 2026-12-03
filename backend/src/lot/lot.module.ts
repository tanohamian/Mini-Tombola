import { Module } from '@nestjs/common';
import { LotService } from './lot.service.js';
import { LotController } from './lot.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lot } from './entities/lot.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([Lot])],
  controllers: [LotController],
  providers: [LotService],
})
export class LotModule {}
