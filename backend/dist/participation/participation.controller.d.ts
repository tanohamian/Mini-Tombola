import { ParticipationService } from './participation.service.js';
import { CreateParticipationDto } from './dto/create-participation.dto.js';
import { UpdateParticipationDto } from './dto/update-participation.dto.js';
export declare class ParticipationController {
    private readonly participationService;
    constructor(participationService: ParticipationService);
    create(createParticipationDto: CreateParticipationDto, campagneId: string): Promise<{
        id: string;
        nom_participant: string;
        lot: {
            nom: string;
        } | null;
    }>;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateParticipationDto: UpdateParticipationDto): string;
    remove(id: string): string;
}
