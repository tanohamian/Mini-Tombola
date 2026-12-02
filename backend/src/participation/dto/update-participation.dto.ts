import { PartialType } from '@nestjs/mapped-types';
import { CreateParticipationDto } from './create-participation.dto.js';

export class UpdateParticipationDto extends PartialType(CreateParticipationDto) {}
