import { Campagne } from "../../campagne/entities/campagne.entity.js";
import { Participation } from "../../participation/entities/participation.entity.js";
export declare class Lot {
    id: string;
    nom: string;
    probabilite: number;
    campagne: Campagne;
    stock: number;
    created_At: Date;
    updatedAt: Date;
    participations: Participation[];
    deletedAt?: Date | null;
}
