import { CampagneService } from './campagne.service.js';
import { CreateCampagneDto } from './dto/create-campagne.dto.js';
import { UpdateCampagneDto } from './dto/update-campagne.dto.js';
export declare class CampagneController {
    private readonly campagneService;
    constructor(campagneService: CampagneService);
    create(createCampagneDto: CreateCampagneDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateCampagneDto: UpdateCampagneDto): string;
    remove(id: string): string;
}
