import { LotService } from './lot.service.js';
import { CreateLotDto } from './dto/create-lot.dto.js';
import { UpdateLotDto } from './dto/update-lot.dto.js';
export declare class LotController {
    private readonly lotService;
    constructor(lotService: LotService);
    create(createLotDto: CreateLotDto, campagneId: string): Promise<import("./entities/lot.entity.js").Lot>;
    findOne(lotId: string, campagneId: string): Promise<import("./entities/lot.entity.js").Lot>;
    update(campagneId: string, lotId: string, updateLotDto: UpdateLotDto): Promise<import("./entities/lot.entity.js").Lot>;
    remove(lotId: string, campagneId: string): Promise<{
        message: string;
    }>;
}
