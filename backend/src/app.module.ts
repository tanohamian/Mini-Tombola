import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampagneModule } from './campagne/campagne.module.js';
import { LotModule } from './lot/lot.module.js';
import { ParticipationModule } from './participation/participation.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type:"better-sqlite3",
      database:"database.sqlite",
      autoLoadEntities:true,
      synchronize:true
    }),
    CampagneModule,
    LotModule,
    ParticipationModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
