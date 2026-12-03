import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LotService } from './lot.service.js';
import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';

@Controller('campagnes')
export class LotController {
  constructor(private readonly lotService: LotService) {}

  @Post(':campagneId/lots')
  create(@Body() createLotDto: CreateLotDto,@Param('campagneId') campagneId: string) {
    return this.lotService.create(createLotDto,campagneId);
  }

  @Get(':campagneId/lots')
  findAll(@Param('campagneId') campagneId: string) {
    return this.lotService.findAll(campagneId);
  }

  @Get(':campagneId/lots/:lotId')
  findOne(@Param('lotId') lotId: string,@Param('campagneId') campagneId: string) {
    return this.lotService.findOne(campagneId,lotId);
  }

  @Patch(':campagneId/lots/:lotId')
  update(@Param('campagneId') campagneId: string,@Param('lotId') lotId: string, @Body() updateLotDto: UpdateLotDto) {
    return this.lotService.update(campagneId,lotId, updateLotDto);
  }

  @Delete(':campagneId/lots/:lotId')
  remove(@Param('lotId') lotId: string,@Param('campagneId') campagneId: string) {
    return this.lotService.remove(campagneId,lotId);
  }
}
