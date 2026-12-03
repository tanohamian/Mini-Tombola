import { CampagneService } from './campagne.service.js';
import { CreateCampagneDto } from './dto/create-campagne.dto.js';
import { UpdateCampagneDto } from './dto/update-campagne.dto.js';
export declare class CampagneController {
    private readonly campagneService;
    constructor(campagneService: CampagneService);
    create(createCampagneDto: CreateCampagneDto): Promise<import("./entities/campagne.entity.js").Campagne | null>;
    findAll(): Promise<import("./entities/campagne.entity.js").Campagne[]>;
    findOne(id: string): Promise<import("./entities/campagne.entity.js").Campagne>;
    statistique(id: string): Promise<{
        participation: number;
        gain: number;
        stock_restant: {
            nom: string;
            stock_restant: number;
        }[];
    }>;
    update(id: string, updateCampagneDto: UpdateCampagneDto): Promise<import("./entities/campagne.entity.js").Campagne>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
