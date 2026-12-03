import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Campagne } from "../../campagne/entities/campagne.entity.js";
import { Lot } from "../../lot/entities/lot.entity.js";

@Entity('participation')
export class Participation {
    @PrimaryGeneratedColumn('uuid')
    id!:string
    
    @Column()
    nom_participant!:string
    
    @Column({type:'text', unique:true})
    numero_participant!:string
    
    @Column({type:'datetime'})
    date_participation!:Date
   
    @ManyToOne('Campagne',(campagne:Campagne)=>campagne.participations)
    campagne:Campagne

    @ManyToOne('Lot',(lot:Lot)=>lot.participations,{nullable:true})
    lot?:Lot | null
}
