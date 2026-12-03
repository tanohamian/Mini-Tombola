import { Campagne } from "../../campagne/entities/campagne.entity.js";
import { Lot } from "../../lot/entities/lot.entity.js";
export declare class Participation {
    id: string;
    nom_participant: string;
    numero_participant: string;
    date_participation: Date;
    campagne: Campagne;
    lot?: Lot | null;
}
