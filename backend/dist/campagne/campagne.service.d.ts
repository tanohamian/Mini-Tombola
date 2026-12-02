import { CreateCampagneDto } from './dto/create-campagne.dto.js';
import { UpdateCampagneDto } from './dto/update-campagne.dto.js';
export declare class CampagneService {
    create(createCampagneDto: CreateCampagneDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateCampagneDto: UpdateCampagneDto): string;
    remove(id: number): string;
}
