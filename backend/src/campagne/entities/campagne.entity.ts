import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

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
    created_At?:Date

    @UpdateDateColumn({
    type: 'datetime'})
    updatedAt?:Date

    @Column({nullable:true,type:'real'})
    probabilite_perte?:number
}
