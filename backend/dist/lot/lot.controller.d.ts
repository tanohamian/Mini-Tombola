import { LotService } from './lot.service.js';
import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
export declare class LotController {
    private readonly lotService;
    constructor(lotService: LotService);
    create(createLotDto: CreateLotDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(campagneId: string, lotId: string, updateLotDto: UpdateLotDto): Promise<string>;
    remove(id: string): string;
}
