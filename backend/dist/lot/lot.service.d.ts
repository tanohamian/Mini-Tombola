import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
import { Repository } from 'typeorm';
import { Lot } from './entities/lot.entity.js';
export declare class LotService {
    private readonly lotRepository;
    constructor(lotRepository: Repository<Lot>);
    create(createLotDto: CreateLotDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(campagneId: string, lotId: string, updateLotDto: UpdateLotDto): Promise<string>;
    remove(id: number): string;
}
