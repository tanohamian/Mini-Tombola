import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ParticipationService } from './participation.service.js';
import { CreateParticipationDto } from './dto/create-participation.dto.js';
import { UpdateParticipationDto } from './dto/update-participation.dto.js';

@Controller('campagnes')
export class ParticipationController {
  constructor(private readonly participationService: ParticipationService) {}

  @Post(':campagneId/participations')
  create(@Body() createParticipationDto: CreateParticipationDto, @Param('campagneId') campagneId:string) {
    return this.participationService.create(createParticipationDto,campagneId);
  }

  @Get()
  findAll() {
    return this.participationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.participationService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateParticipationDto: UpdateParticipationDto) {
    return this.participationService.update(+id, updateParticipationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.participationService.remove(+id);
  }
}
