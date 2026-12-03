var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Campagne } from "../../campagne/entities/campagne.entity.js";
let Participation = class Participation {
    id;
    nom_participant;
    numero_participant;
    date_participation;
    campagne;
    lot;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], Participation.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Participation.prototype, "nom_participant", void 0);
__decorate([
    Column({ type: 'text' }),
    __metadata("design:type", String)
], Participation.prototype, "numero_participant", void 0);
__decorate([
    Column({ type: 'datetime' }),
    __metadata("design:type", Date)
], Participation.prototype, "date_participation", void 0);
__decorate([
    ManyToOne('Campagne', (campagne) => campagne.participations),
    __metadata("design:type", Campagne)
], Participation.prototype, "campagne", void 0);
__decorate([
    ManyToOne('Lot', (lot) => lot.participations, { nullable: true }),
    __metadata("design:type", Object)
], Participation.prototype, "lot", void 0);
Participation = __decorate([
    Entity('participation')
], Participation);
export { Participation };
//# sourceMappingURL=participation.entity.js.map