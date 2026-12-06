import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Lot } from "../../lot/entities/lot.entity.js";
import { Participation } from "../../participation/entities/participation.entity.js";

@Entity('campagne')
export class Campagne {
    @PrimaryGeneratedColumn('uuid')
    id!:string
    
    @Column({type:'text'})
    titre!:string

    @Column({type:'datetime'})
    date_debut!:Date
    
    @Column({type:'datetime'})
    date_fin!:Date

    @CreateDateColumn({type:'datetime'})
    created_At!:Date

    @UpdateDateColumn({
    type: 'datetime'})
    updatedAt?:Date

    @Column({nullable:true,type:'real'})
    probabilite_perte?:number

    @OneToMany('Lot',(lot:Lot)=>lot.campagne,{cascade:true})
    lots:Lot[]

    @OneToMany('Participation',(participation:Participation)=>participation.campagne)
    participations:Participation[]


    @DeleteDateColumn({ type: 'datetime', nullable:true })
    deletedAt?: Date | null;
}
