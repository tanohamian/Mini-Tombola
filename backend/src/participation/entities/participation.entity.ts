import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Campagne } from "../../campagne/entities/campagne.entity.js";

@Entity('participation')
export class Participation {
    @PrimaryGeneratedColumn('uuid')
    id!:string
    @Column()
    nom_participant!:string
    @Column()
    numero_particpant!:number
    @Column({type:'datetime'})
    date_participation!:Date
    @Column()
    resultat!:number
    @ManyToOne('Campagne',(campagne:Campagne)=>campagne.participations)
    campagne:Campagne
}
