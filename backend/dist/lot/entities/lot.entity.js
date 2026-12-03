var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Campagne } from "../../campagne/entities/campagne.entity.js";
let Lot = class Lot {
    id;
    nom;
    probabilite;
    campagne;
    stock;
    created_At;
    updatedAt;
    participations;
    deletedAt;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], Lot.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Lot.prototype, "nom", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], Lot.prototype, "probabilite", void 0);
__decorate([
    ManyToOne('Campagne', (campagne) => campagne.lots),
    __metadata("design:type", Campagne)
], Lot.prototype, "campagne", void 0);
__decorate([
    Column({ type: 'int' }),
    __metadata("design:type", Number)
], Lot.prototype, "stock", void 0);
__decorate([
    CreateDateColumn({ type: 'datetime' }),
    __metadata("design:type", Date)
], Lot.prototype, "created_At", void 0);
__decorate([
    UpdateDateColumn({ type: 'datetime' }),
    __metadata("design:type", Date)
], Lot.prototype, "updatedAt", void 0);
__decorate([
    OneToMany('Participation', (participation) => participation.lot),
    __metadata("design:type", Array)
], Lot.prototype, "participations", void 0);
__decorate([
    DeleteDateColumn({ type: 'datetime' }),
    __metadata("design:type", Object)
], Lot.prototype, "deletedAt", void 0);
Lot = __decorate([
    Entity('lot')
], Lot);
export { Lot };
//# sourceMappingURL=lot.entity.js.map