import { Test, TestingModule } from '@nestjs/testing';
import { ParticipationService } from './participation.service.js';
import { DataSource } from 'typeorm';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Campagne } from '../campagne/entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
import { Participation } from './entities/participation.entity.js';
import { ParticipationModule } from './participation.module.js';
import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateCampagneDto } from '../campagne/dto/create-campagne.dto.js';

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


      it("Création d'une participer avec une campagne inexistente", async () => {
        await expect(
          service.create(
            {
              nom_participant: 'Jean',
              numero_participant: '0700000000',
            },
            'campagne-inexistante',
          ),
        ).rejects.toThrow(NotFoundException);
      });

      it("Pariciper à une campagne qui n'a pas encore commencé", async () => {

        const createCampagneDto: CreateCampagneDto = {
              titre: 'Campagne Noël',
              date_debut: new Date(Date.now() + 24 * 60 * 60 * 1000),
              date_fin: new Date(Date.now() + 48 * 60 * 60 * 1000),
              lots: [
                {
                  nom: 'Téléphone',
                  probabilite: 20,
                  stock: 5,
                },
                {
                  nom: 'Ordinateur',
                  probabilite: 10,
                  stock: 2,
                },
              ],
            };
        const campagneRepository = dataSource.getRepository(Campagne);

       

        const campagneEnregistree = await campagneRepository.save(createCampagneDto);

        await expect(
          service.create(
            {
              nom_participant: 'Jean',
              numero_participant: '0700000000',
            },
            campagneEnregistree.id!,
          ),
        ).rejects.toThrow(BadRequestException);
      });

      it("Participer à une campagne terminée", async () => {

        const createCampagneDto: CreateCampagneDto = {
          titre: 'Campagne Noël',
          date_debut: new Date(Date.now() - 48 * 60 * 60 * 1000),
          date_fin: new Date(Date.now() - 24 * 60 * 60 * 1000),
          lots: [
            {
              nom: 'Téléphone',
              probabilite: 20,
              stock: 5,
            },
            {
              nom: 'Ordinateur',
              probabilite: 10,
              stock: 2,
            },
          ],
        };

        const campagneRepository = dataSource.getRepository(Campagne);

        const campagneEnregistree = await campagneRepository.save(createCampagneDto);

        await expect(
          service.create(
            {
              nom_participant: 'Jean',
              numero_participant: '0700000000',
            },
            campagneEnregistree.id!,
          ),
        ).rejects.toThrow(BadRequestException);
      });

      it('Refuser une deuxième participation du même numéro le même jour', async () => {

        const campagneRepository = dataSource.getRepository(Campagne);

        const campagne = campagneRepository.create({
          titre: 'Campagne Noël',
          date_debut: new Date(Date.now() - 24 * 60 * 60 * 1000),
          date_fin: new Date(Date.now() + 24 * 60 * 60 * 1000),
          lots: [
            {
              nom: 'Téléphone',
              probabilite: 20,
              stock: 5,
            },
            {
              nom: 'Ordinateur',
              probabilite: 10,
              stock: 2,
            },
          ],
        });

        const campagneEnregistree = await campagneRepository.save(campagne);

        const participationDto = {
          nom_participant: 'Jean',
          numero_participant: '0700000000',
        };

        await service.create(participationDto, campagneEnregistree.id!);

        await expect(
          service.create(participationDto, campagneEnregistree.id!),
        ).rejects.toThrow(ConflictException);
      });

      it("Participation lorsque les lots ont un stock à 0", async () => {

        const campagneRepository = dataSource.getRepository(Campagne);

        const campagne = campagneRepository.create({
          titre: 'Campagne Noël',
          date_debut: new Date(Date.now() - 24 * 60 * 60 * 1000),
          date_fin: new Date(Date.now() + 24 * 60 * 60 * 1000),
          lots: [
            {
              nom: 'Téléphone',
              probabilite: 20,
              stock: 1,
            },
            {
              nom: 'Ordinateur',
              probabilite: 10,
              stock: 1,
            },
          ],
        });

        const campagneEnregistree = await campagneRepository.save(campagne);
        const lotRepository = dataSource.getRepository(Lot);
        await lotRepository.update(
          { campagne: { id: campagneEnregistree.id } },
          { stock: 0 },
        )
        await expect(
          service.create(
            {
              nom_participant: 'Jean',
              numero_participant: '0700000000',
            },
            campagneEnregistree.id!,
          ),
        ).rejects.toThrow(NotFoundException);
      });

      it('Enregistrer une participation gagnante', async () => {
        const campagneRepository = dataSource.getRepository(Campagne);
        const lotRepository = dataSource.getRepository(Lot);
        const participationRepository = dataSource.getRepository(Participation);

        const campagne = campagneRepository.create({
          titre: 'Campagne Noël',
          date_debut: new Date(Date.now() - 24 * 60 * 60 * 1000),
          date_fin: new Date(Date.now() + 24 * 60 * 60 * 1000),
          lots: [
            {
              nom: 'Téléphone',
              probabilite: 100,
              stock: 2,
            },
          ],
        });

        const campagneEnregistree = await campagneRepository.save(campagne);

        const participation = await service.create(
          {
            nom_participant: 'Jean',
            numero_participant: '0700000000',
          },
          campagneEnregistree.id!,
        );

        const participationEnregistree = await participationRepository.findOne({
          where: { id: participation.id },
          relations: { lot: true },
        });


        const lot = await lotRepository.findOne({
          where: { id: participationEnregistree!.lot!.id },
        });

        expect(participationEnregistree!.lot).not.toBeNull();
        expect(participationEnregistree!.lot!.nom).toBe('Téléphone');
        expect(lot!.stock).toBe(1);
      });

      it('Enregistrer une participation perdante', async () => {
        const campagneRepository = dataSource.getRepository(Campagne);
        const participationRepository = dataSource.getRepository(Participation);

        const campagne = campagneRepository.create({
          titre: 'Campagne Noël',
          date_debut: new Date(Date.now() - 24 * 60 * 60 * 1000),
          date_fin: new Date(Date.now() + 24 * 60 * 60 * 1000),
          lots: [
            {
              nom: 'Téléphone',
              probabilite: 0,
              stock: 2,
            },
          ],
        });

        const campagneEnregistree = await campagneRepository.save(campagne);

        const participation = await service.create(
          {
            nom_participant: 'Jean',
            numero_participant: '0700000000',
          },
          campagneEnregistree.id!,
        );

        const participationEnregistree = await participationRepository.findOne({
          where: { id: participation.id },
          relations: { lot: true },
        });

        expect(participationEnregistree).not.toBeNull();
        expect(participationEnregistree!.lot).toBeNull();
      });

      it('Le même numéro participe le jour suivant', async () => {
        const campagneRepository = dataSource.getRepository(Campagne);
        const participationRepository = dataSource.getRepository(Participation);

        const campagne = campagneRepository.create({
          titre: 'Campagne Noël',
          date_debut: new Date(Date.now() - 48 * 60 * 60 * 1000),
          date_fin: new Date(Date.now() + 48 * 60 * 60 * 1000),
          lots: [
            {
              nom: 'Téléphone',
              probabilite: 100,
              stock: 5,
            },
          ],
        });

        const campagneEnregistree = await campagneRepository.save(campagne);

        const participationDto = {
          nom_participant: 'Jean',
          numero_participant: '0700000000',
        };

        const premiereParticipation = await service.create(
          participationDto,
          campagneEnregistree.id!,
        );

        const hier = new Date();
        hier.setUTCDate(hier.getUTCDate() - 1);

        await participationRepository.update(
          premiereParticipation.id,
          { date_participation: hier },
        );

        const deuxiemeParticipation = await service.create(
          participationDto,
          campagneEnregistree.id!,
        );

        expect(deuxiemeParticipation).toBeDefined();
        expect(deuxiemeParticipation.numero_participant).toBe('0700000000');

        const participations = await participationRepository.find({
          where: {
            campagne: { id: campagneEnregistree.id },
            numero_participant: '0700000000',
          },
        });

        expect(participations).toHaveLength(2);
      });

      it('Le même numéro participe à deux campagnes différentes', async () => {
        const campagneRepository = dataSource.getRepository(Campagne);
        const participationRepository = dataSource.getRepository(Participation);

        const createCampagne = (titre: string) =>
          campagneRepository.create({
            titre,
            date_debut: new Date(Date.now() - 24 * 60 * 60 * 1000),
            date_fin: new Date(Date.now() + 24 * 60 * 60 * 1000),
            lots: [
              {
                nom: 'Téléphone',
                probabilite: 100,
                stock: 5,
              },
            ],
          });

        const campagne1 = await campagneRepository.save(
          createCampagne('Campagne Noël'),
        );

        const campagne2 = await campagneRepository.save(
          createCampagne('Campagne Nouvel An'),
        );

        const participationDto = {
          nom_participant: 'Jean',
          numero_participant: '0700000000',
        };

        const participation1 = await service.create(
          participationDto,
          campagne1.id!,
        );

        const participation2 = await service.create(
          participationDto,
          campagne2.id!,
        );

        expect(participation1).toBeDefined();
        expect(participation2).toBeDefined();

        const participations = await participationRepository.find({
          where: {
            numero_participant: '0700000000',
          },
        });

        expect(participations).toHaveLength(2);
      });

    afterAll(async () => {
        await moduleRef.close();
    });
});
