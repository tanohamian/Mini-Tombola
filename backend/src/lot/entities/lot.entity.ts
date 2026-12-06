import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Campagne } from "../../campagne/entities/campagne.entity.js";
import { Participation } from "../../participation/entities/participation.entity.js";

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

    @Column({type:'int'})
    stock!:number
    
    @CreateDateColumn({type:'datetime'})
    created_At!:Date
    
    @UpdateDateColumn({type: 'datetime'})
    updatedAt!:Date

    @OneToMany('Participation',(participation:Participation)=>participation.lot)
    participations:Participation[]

    @DeleteDateColumn({ type: 'datetime' })
    deletedAt?: Date | null;

}
