var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ArrayNotEmpty, IsArray, IsDate, IsNotEmpty, IsString } from "class-validator";
import { CreateLotDto } from "../../lot/dto/create-lot.dto.js";
import { Type } from "class-transformer";
export class CreateCampagneDto {
    titre;
    date_debut;
    date_fin;
    lots;
}
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateCampagneDto.prototype, "titre", void 0);
__decorate([
    IsNotEmpty(),
    IsDate(),
    Type(() => Date),
    __metadata("design:type", Date)
], CreateCampagneDto.prototype, "date_debut", void 0);
__decorate([
    IsNotEmpty(),
    IsDate(),
    Type(() => Date),
    __metadata("design:type", Date)
], CreateCampagneDto.prototype, "date_fin", void 0);
__decorate([
    IsArray(),
    ArrayNotEmpty(),
    Type(() => CreateLotDto),
    __metadata("design:type", Array)
], CreateCampagneDto.prototype, "lots", void 0);
//# sourceMappingURL=create-campagne.dto.js.map