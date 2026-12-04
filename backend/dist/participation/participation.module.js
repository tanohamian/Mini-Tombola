var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ParticipationService } from './participation.service.js';
import { ParticipationController } from './participation.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Participation } from './entities/participation.entity.js';
import { Campagne } from '../campagne/entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
let ParticipationModule = class ParticipationModule {
};
ParticipationModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Participation, Campagne, Lot])],
        controllers: [ParticipationController],
        providers: [ParticipationService],
    })
], ParticipationModule);
export { ParticipationModule };
//# sourceMappingURL=participation.module.js.map