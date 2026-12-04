var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
let Campagne = class Campagne {
    id;
    titre;
    date_debut;
    date_fin;
    created_At;
    updatedAt;
    probabilite_perte;
    lots;
    participations;
    deletedAt;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], Campagne.prototype, "id", void 0);
__decorate([
    Column({ type: 'text' }),
    __metadata("design:type", String)
], Campagne.prototype, "titre", void 0);
__decorate([
    Column({ type: 'datetime' }),
    __metadata("design:type", Date)
], Campagne.prototype, "date_debut", void 0);
__decorate([
    Column({ type: 'datetime' }),
    __metadata("design:type", Date)
], Campagne.prototype, "date_fin", void 0);
__decorate([
    CreateDateColumn({ type: 'datetime' }),
    __metadata("design:type", Date)
], Campagne.prototype, "created_At", void 0);
__decorate([
    UpdateDateColumn({
        type: 'datetime'
    }),
    __metadata("design:type", Date)
], Campagne.prototype, "updatedAt", void 0);
__decorate([
    Column({ nullable: true, type: 'real' }),
    __metadata("design:type", Number)
], Campagne.prototype, "probabilite_perte", void 0);
__decorate([
    OneToMany('Lot', (lot) => lot.campagne, { cascade: true }),
    __metadata("design:type", Array)
], Campagne.prototype, "lots", void 0);
__decorate([
    OneToMany('Participation', (participation) => participation.campagne),
    __metadata("design:type", Array)
], Campagne.prototype, "participations", void 0);
__decorate([
    DeleteDateColumn({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Campagne.prototype, "deletedAt", void 0);
Campagne = __decorate([
    Entity('campagne')
], Campagne);
export { Campagne };
//# sourceMappingURL=campagne.entity.js.map