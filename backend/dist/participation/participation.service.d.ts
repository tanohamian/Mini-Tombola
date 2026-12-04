import { CreateParticipationDto } from './dto/create-participation.dto.js';
import { UpdateParticipationDto } from './dto/update-participation.dto.js';
import { DataSource, Repository } from 'typeorm';
import { Participation } from './entities/participation.entity.js';
import { Campagne } from '../campagne/entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
export declare class ParticipationService {
    private readonly participationRepository;
    private readonly campagneRepository;
    private readonly lotRepository;
    private readonly dataSource;
    constructor(participationRepository: Repository<Participation>, campagneRepository: Repository<Campagne>, lotRepository: Repository<Lot>, dataSource: DataSource);
    create(createParticipationDto: CreateParticipationDto, campagneId: string): Promise<{
        id: string;
        nom_participant: string;
        lot: {
            nom: string;
        } | null;
    }>;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateParticipationDto: UpdateParticipationDto): string;
    remove(id: number): string;
}
