import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
import { DataSource, Repository } from 'typeorm';
import { Lot } from './entities/lot.entity.js';
export declare class LotService {
    private readonly lotRepository;
    private readonly dataSource;
    constructor(lotRepository: Repository<Lot>, dataSource: DataSource);
    create(createLotDto: CreateLotDto, campagneId: string): Promise<Lot>;
    findOne(campagneId: string, lotId: string): Promise<Lot>;
    update(campagneId: string, lotId: string, updateLotDto: UpdateLotDto): Promise<Lot>;
    remove(campagneId: string, lotId: string): Promise<{
        message: string;
    }>;
}
