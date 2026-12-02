import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
export declare class LotService {
    create(createLotDto: CreateLotDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateLotDto: UpdateLotDto): string;
    remove(id: number): string;
}
