import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Campagne } from "../../campagne/entities/campagne.entity.js";

@Entity('lot')
export class Lot {
    @PrimaryGeneratedColumn('uuid')
    id!:string

    @Column()
    nom!:string

    @Column({type:'real'})
    probabilite!:number

    @ManyToOne('Campagne',(campagne:Campagne)=>campagne.lots)
    campagne:Campagne

    @CreateDateColumn({type:'datetime'})
    created_At!:Date
    
    @UpdateDateColumn({type: 'datetime'})
    updatedAt!:Date

}
