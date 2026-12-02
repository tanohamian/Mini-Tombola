import { Module } from '@nestjs/common';
import { LotService } from './lot.service.js';
import { LotController } from './lot.controller.js';

@Module({
  controllers: [LotController],
  providers: [LotService],
})
export class LotModule {}
