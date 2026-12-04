import { UpdateCampagneDto } from './dto/update-campagne.dto.js';
import { DataSource, Repository } from 'typeorm';
import { Campagne } from './entities/campagne.entity.js';
import { CreateCampagneDto } from './dto/create-campagne.dto.js';
export declare class CampagneService {
    private readonly campagneRepository;
    private readonly dataSource;
    constructor(campagneRepository: Repository<Campagne>, dataSource: DataSource);
    create(createCampagneDto: CreateCampagneDto): Promise<Campagne | null>;
    findAll(): Promise<{
        id: string;
        titre: string;
        date_debut: Date;
        date_fin: Date;
        nombre_participations: number;
    }[]>;
    findOne(id: string): Promise<Campagne>;
    update(id: string, updateCampagneDto: UpdateCampagneDto): Promise<Campagne>;
    remove(id: string): Promise<{
        message: string;
    }>;
    statistique(id: string): Promise<{
        participation: number;
        gain: number;
        stock_restant: {
            nom: string;
            stock_restant: number;
        }[];
    }>;
}
