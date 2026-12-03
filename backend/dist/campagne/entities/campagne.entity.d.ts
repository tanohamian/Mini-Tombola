import { Lot } from "../../lot/entities/lot.entity.js";
import { Participation } from "../../participation/entities/participation.entity.js";
export declare class Campagne {
    id: string;
    titre: string;
    date_debut: Date;
    date_fin: Date;
    created_At: Date;
    updatedAt?: Date;
    probabilite_perte?: number;
    lots: Lot[];
    participations: Participation[];
    deletedAt?: Date | null;
}
