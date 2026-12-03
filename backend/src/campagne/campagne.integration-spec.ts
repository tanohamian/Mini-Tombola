import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { CampagneService } from './campagne.service.js';
import { Participation } from '../participation/entities/participation.entity.js';
import { Campagne } from './entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
import { CampagneModule } from './campagne.module.js';


describe('CampagneService - Integration', () => {
  let service: CampagneService;
  let dataSource: DataSource;
  let moduleRef: TestingModule;

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'better-sqlite3',
          database: ':memory:',
          entities: [Campagne, Lot, Participation],
          synchronize: true,
        }),
        CampagneModule,
      ],
    }).compile();

    service = moduleRef.get<CampagneService>(CampagneService);
    dataSource = moduleRef.get<DataSource>(DataSource);
  });

  afterAll(async () => {
    await moduleRef.close();
  });
});