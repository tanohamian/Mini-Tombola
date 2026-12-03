import { CreateLotDto } from "../../lot/dto/create-lot.dto.js";
export declare class CreateCampagneDto {
    titre: string;
    date_debut: Date;
    date_fin: Date;
    lots: CreateLotDto[];
}
