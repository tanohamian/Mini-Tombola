import { CreateParticipationDto } from './dto/create-participation.dto.js';
import { UpdateParticipationDto } from './dto/update-participation.dto.js';
export declare class ParticipationService {
    create(createParticipationDto: CreateParticipationDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateParticipationDto: UpdateParticipationDto): string;
    remove(id: number): string;
}
