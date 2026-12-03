import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { CampagneService } from './campagne.service.js';
import { Participation } from '../participation/entities/participation.entity.js';
import { Campagne } from './entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
import { CampagneModule } from './campagne.module.js';
import { CreateCampagneDto } from './dto/create-campagne.dto.js';
import { BadRequestException, NotFoundException } from '@nestjs/common';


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

  beforeEach(async () => {
    await dataSource.getRepository(Participation).clear();
    await dataSource.getRepository(Lot).clear();
    await dataSource.getRepository(Campagne).clear();
  });
  
  it("Création d'une campagne avec des lots différents", async () => {

    const createCampagneDto: CreateCampagneDto = {
      titre: 'Campagne Noël',
      date_debut: new Date('2026-12-01T00:00:00'),
      date_fin: new Date('2026-12-31T23:59:59'),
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

    const resultat = await service.create(createCampagneDto);
    expect(resultat).not.toBeNull();
    expect(resultat?.titre).toBe('Campagne Noël');
    expect(resultat?.probabilite_perte).toBe(70);
    expect(resultat?.lots).toHaveLength(2);
  });

  it('Refuser deux lots ayant le même nom', async () => {
    await expect(
      service.create({
        titre: 'Campagne spéciale',
        date_debut: new Date('2027-01-01'),
        date_fin: new Date('2027-01-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
          { nom: 'Téléphone', probabilite: 30, stock: 3 },
        ],
      }),
    ).rejects.toThrow('Deux lots ne peuvent pas avoir le même nom');
  });

  it('Refuser une campagne dont la somme des probabilités dépasse 100', async () => {
    await expect(
      service.create({
        titre: 'Campagne spéciale',
        date_debut: new Date('2027-02-01'),
        date_fin: new Date('2027-02-28'),
        lots: [
          { nom: 'Téléphone', probabilite: 60, stock: 5 },
          { nom: 'Ordinateur', probabilite: 50, stock: 2 },
        ],
      }),
    ).rejects.toThrow(
      'La somme des probabilités dépasse 100 %',
    );
  });

  it('Refuser une campagne dont la date de début est supérieure à la date de fin', async () => {
    await expect(
      service.create({
        titre: 'Campagne spéciale',
        date_debut: new Date('2027-02-28'),
        date_fin: new Date('2027-02-01'),
        lots: [
          { nom: 'Téléphone', probabilite: 30, stock: 5 },
          { nom: 'Ordinateur', probabilite: 50, stock: 2 },
        ],
      }),
    ).rejects.toThrow(
      'La date de fin doit être supérieure à la date de début',
    );
  });


  it('Refuser une campagne sans lots', async () => {
    await expect(
      service.create({
        titre: 'Campagne spéciale',
        date_debut: new Date('2027-02-28'),
        date_fin: new Date('2027-02-28'),
        lots: [],
      }),
    ).rejects.toThrow(
      "Au moins un lot pour la création d'une campagne",
    );
  });


  it('Refuser une campagne qui existe déjà', async () => {
      const campagne = {
        titre: 'Campagne spéciale',
        date_debut: new Date('2027-03-01'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      await service.create(campagne);

      await expect(
        service.create(campagne),
      ).rejects.toThrow(
        'Une campagne portant ce titre existe déjà sur cette période',
      );
  });

  it('Autoriser deux campagnes différentes sur la même période', async () => {
      const dateDebut = new Date('2027-04-01');
      const dateFin = new Date('2027-04-30');

      const campagne1 = await service.create({
        titre: 'Campagne Pâques',
        date_debut: dateDebut,
        date_fin: dateFin,
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      });

      const campagne2 = await service.create({
        titre: 'Campagne Ramadan',
        date_debut: dateDebut,
        date_fin: dateFin,
        lots: [
          { nom: 'Ordinateur', probabilite: 30, stock: 2 },
        ],
      });

      expect(campagne1).not.toBeNull();
      expect(campagne2).not.toBeNull();

      expect(campagne1?.titre).toBe('Campagne Pâques');
      expect(campagne2?.titre).toBe('Campagne Ramadan');
  });

  it('Récuprer toutes les campagnes',async ()=>{
      const campagne1 = {
        titre: 'Campagne Pâques',
        date_debut: new Date('2027-03-02'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      const campagne2 = {
        titre: 'Campagne Ramadan',
        date_debut: new Date('2027-04-01'),
        date_fin: new Date('2027-06-28'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      const campagne3 = {
        titre: 'Campagne spéciale',
        date_debut: new Date('2027-04-01'),
        date_fin: new Date('2027-05-14'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      await service.create(campagne1)
      await service.create(campagne2)
      await service.create(campagne3)

      const campagnes = await service.findAll()
      expect(campagnes).toHaveLength(3)
      expect(campagnes.map(campagne => campagne.titre)).toEqual(
        expect.arrayContaining([
          'Campagne Pâques',
          'Campagne Ramadan',
          'Campagne spéciale',
        ]),
      );
  })

  it('Récupérer une campagne avec ses lots', async () => {
      const nouvelleCampagne = {
        titre: 'Campagne Pâques',
        date_debut: new Date('2027-03-02'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
          { nom: 'Ordinateur', probabilite: 10, stock: 3 },
        ],
      };

      const campagneCreee = await service.create(nouvelleCampagne);

      const campagne = await service.findOne(campagneCreee!.id);

      expect(campagne).toBeDefined();
      expect(campagne.id).toBe(campagneCreee!.id);
      expect(campagne.titre).toBe('Campagne Pâques');
      expect(campagne.lots).toHaveLength(2);
  });

  it('Retourner une erreur si la campagne est introuvable', async () => {
    await expect(
      service.findOne('identifiant-inexistant'),
    ).rejects.toThrow(NotFoundException);
  });


  it("Modifier le titre d'une campagne", async () => {
      const nouvelleCampagne = {
        titre: 'Campagne Pâques',
        date_debut: new Date('2027-03-02'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      const campagneCreee = await service.create(nouvelleCampagne);

      const updateCampagneDto = {
        titre: 'Campagne Ramadan',
      };

      const campagneModifiee = await service.update(
        campagneCreee!.id,
        updateCampagneDto,
      );

      expect(campagneModifiee.titre).toBe('Campagne Ramadan');
      expect(campagneModifiee.date_debut).toEqual(new Date('2027-03-02'));
      expect(campagneModifiee.date_fin).toEqual(new Date('2027-03-31'));
  });

  it("Modifier la date de début d'une campagne", async () => {
      const nouvelleCampagne = {
        titre: 'Campagne Pâques',
        date_debut: new Date('2027-03-02'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      const campagneCreee = await service.create(nouvelleCampagne);

      const campagneModifiee = await service.update(campagneCreee!.id, {
        date_debut: new Date('2027-03-05'),
      });

      expect(campagneModifiee.date_debut).toEqual(
        new Date('2027-03-05'),
      );

      expect(campagneModifiee.date_fin).toEqual(
        new Date('2027-03-31'),
      );
  });

  it('Refuser une modification avec une date de début supérieure à la date de fin', async () => {
      const nouvelleCampagne = {
        titre: 'Campagne Pâques',
        date_debut: new Date('2027-03-02'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      const campagneCreee = await service.create(nouvelleCampagne);

      await expect(
        service.update(campagneCreee!.id, {
          date_debut: new Date('2027-04-05'),
        }),
      ).rejects.toThrow(BadRequestException);
  });

  it("Refuser la modification d'une campagne inexistante", async () => {
      await expect(
        service.update('identifiant-inexistant', {
          titre: 'Nouveau titre',
        }),
      ).rejects.toThrow(NotFoundException);
  });

  it('Supprimer logiquement une campagne', async () => {

      const nouvelleCampagne = {
        titre: 'Campagne Pâques',
        date_debut: new Date('2027-03-02'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
        ],
      };

      const campagneCreee = await service.create(nouvelleCampagne);

      const resultat = await service.remove(campagneCreee!.id);

      expect(resultat.message).toBe('campagne supprimée');

      const campagnes = await service.findAll();
      expect(campagnes).toHaveLength(0);

      const campagneSupprimee = await dataSource
        .getRepository(Campagne)
        .findOne({
          where: { id: campagneCreee!.id },
          withDeleted: true,
        });

      expect(campagneSupprimee).not.toBeNull();
      expect(campagneSupprimee!.deletedAt).not.toBeNull();
  });

  it("Refuser la suppression d'une campagne inexistante", async () => {
    await expect(
      service.remove('identifiant-inexistant'),
    ).rejects.toThrow(NotFoundException);
  });

  it('Refuser la création si un lot possède un stock égal à zéro', async () => {
      await expect(
        service.create({
          titre: 'Campagne Noël',
          date_debut: new Date('2026-12-01'),
          date_fin: new Date('2026-12-31'),
          lots: [
            { nom: 'Téléphone', probabilite: 20, stock: 5 },
            { nom: 'Ordinateur', probabilite: 10, stock: 0 },
          ],
        }),
      ).rejects.toThrow(BadRequestException);
  });

  it('Refuser la création si un lot possède un stock négatif', async () => {
    await expect(
      service.create({
        titre: 'Campagne Noël',
        date_debut: new Date('2026-12-01'),
        date_fin: new Date('2026-12-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 5 },
          { nom: 'Ordinateur', probabilite: 10, stock: -2 },
        ],
      }),
    ).rejects.toThrow(BadRequestException);
  });

  /*it("Calculer les statistiques d'une campagne", async () => {
      const campagneCreee = await service.create({
        titre: 'Campagne Pâques',
        date_debut: new Date('2027-03-02'),
        date_fin: new Date('2027-03-31'),
        lots: [
          { nom: 'Téléphone', probabilite: 20, stock: 3 },
          { nom: 'Ordinateur', probabilite: 10, stock: 3 },
        ],
      });

      const telephone = campagneCreee!.lots.find(
        lot => lot.nom === 'Téléphone',
      );

      const participationRepository = dataSource.getRepository(Participation);

      await participationRepository.save([
        {
          nom_participant: 'Jean',
          numero_particpant: "0700000001",
          date_participation: new Date(),
          campagne: campagneCreee!,
          lot: telephone!,
        },
        {
          nom_participant: 'Paul',
          numero_particpant: "0700000002",
          date_participation: new Date(),
          campagne: campagneCreee!,
          lot: telephone!,
        },
        {
          nom_participant: 'Marie',
          numero_particpant: "0700000003",
          date_participation: new Date(),
          campagne: campagneCreee!,
          lot: null,
        },
      ]);

      const statistiques = await service.statistique(campagneCreee!.id);

      expect(statistiques.participation).toBe(3);
      expect(statistiques.gain).toBe(2);

      expect(statistiques.stock_restant).toEqual(
        expect.arrayContaining([
          { nom: 'Téléphone', stock_restant: 3 },
          { nom: 'Ordinateur', stock_restant: 3 },
        ]),
      );
  });*/

  afterAll(async () => {
    await moduleRef.close();
  });

  
});