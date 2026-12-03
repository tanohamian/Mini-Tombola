import { Test, TestingModule } from '@nestjs/testing';
import { ParticipationService } from './participation.service.js';
import { DataSource } from 'typeorm';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Campagne } from '../campagne/entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
import { Participation } from './entities/participation.entity.js';
import { ParticipationModule } from './participation.module.js';

describe('ParticipationService - Intégration', () => {
  let service: ParticipationService;
  let dataSource: DataSource;
  let moduleRef: TestingModule

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
    imports: [
      TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: ':memory:',
      entities: [Campagne, Lot, Participation],
        synchronize: true,
      }),
      ParticipationModule,
    ],
    }).compile();
      
    service = moduleRef.get<ParticipationService>(ParticipationService);
    dataSource = moduleRef.get<DataSource>(DataSource);
    });

    beforeEach(async () => {
      await dataSource.getRepository(Participation).clear();
      await dataSource.getRepository(Lot).clear();
      await dataSource.getRepository(Campagne).clear();
    });






    
    afterAll(async () => {
        await moduleRef.close();
    });
});
