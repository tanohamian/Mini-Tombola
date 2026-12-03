import { DataSource } from "typeorm";
import { LotService } from "./lot.service.js";
import { Test, TestingModule } from "@nestjs/testing";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Campagne } from "../campagne/entities/campagne.entity.js";
import { Lot } from "./entities/lot.entity.js";
import { Participation } from "../participation/entities/participation.entity.js";
import { LotModule } from "./lot.module.js";
import { BadRequestException, ConflictException, NotFoundException } from "@nestjs/common";

describe('LotService - Intégration', ()=>{
    let service: LotService;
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
            LotModule,
          ],
        }).compile();
    
        service = moduleRef.get<LotService>(LotService);
        dataSource = moduleRef.get<DataSource>(DataSource);
    });
    beforeEach(async () => {
        await dataSource.getRepository(Participation).clear();
        await dataSource.getRepository(Lot).clear();
        await dataSource.getRepository(Campagne).clear();
    });



    it('Créer un lot', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        const resultat = await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        expect(resultat).toBeDefined();
        expect(resultat.nom).toBe('Téléphone');
        expect(resultat.probabilite).toBe(20);
        expect(resultat.stock).toBe(5);
        expect(resultat.campagne.id).toBe(campagne.id);

        const campagneModifiee = await dataSource
            .getRepository(Campagne)
            .findOne({
                where: { id: campagne.id },
                relations: { lots: true }});

        expect(campagneModifiee!.probabilite_perte).toBe(80);
    });

    it('Refuser la création de deux lots avec le même nom dans une campagne', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 80,
        });

        await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        const campagneVerifiee = await dataSource
        .getRepository(Campagne)
        .findOne({
            where: { id: campagne.id },
            relations: { lots: true },
        });

        console.log("lots : ",campagneVerifiee?.lots);
        await expect(
          service.create(
            {
                nom: 'téléphone',
                probabilite: 10,
                stock: 3,
            },
            campagne.id,
            ),
        ).rejects.toThrow(ConflictException);
    });


    it("Refuser la création d'un lot avec un stock inférieur ou égal à zéro", async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        await expect(
            service.create(
            {
                nom: 'Téléphone',
                probabilite: 20,
                stock: 0,
            },
            campagne.id,
            ),
        ).rejects.toThrow(BadRequestException);

        await expect(
            service.create(
            {
                nom: 'Ordinateur',
                probabilite: 20,
                stock: -5,
            },
            campagne.id,
            ),
        ).rejects.toThrow(BadRequestException);
    });

    it("Refuser la création d'un lot avec une probabilité invalide", async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        await expect(
            service.create(
            {
                nom: 'Téléphone',
                probabilite: -10,
                stock: 5,
            },
            campagne.id,
            ),
        ).rejects.toThrow(BadRequestException);

        await expect(
            service.create(
            {
                nom: 'Ordinateur',
                probabilite: 110,
                stock: 5,
            },
            campagne.id,
            ),
        ).rejects.toThrow(BadRequestException);
    });

    it('Refuser la création si la somme des probabilités dépasse 100 %', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        await service.create(
            {
            nom: 'Téléphone',
            probabilite: 40,
            stock: 5,
            },
            campagne.id,
        );

        await service.create(
            {
            nom: 'Ordinateur',
            probabilite: 35,
            stock: 3,
            },
            campagne.id,
        );

        await expect(
            service.create(
            {
                nom: 'Télévision',
                probabilite: 30,
                stock: 2,
            },
            campagne.id,
            ),
        ).rejects.toThrow(BadRequestException);
    });

    it('Récupérer un lot appartenant à une campagne', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        const lot = await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        const resultat = await service.findOne(campagne.id, lot.id);

        expect(resultat).not.toBeNull();
        expect(resultat?.id).toBe(lot.id);
        expect(resultat?.nom).toBe('Téléphone');
        expect(resultat?.campagne.id).toBe(campagne.id);
    });

    it('Modifier un lot existant', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        const lot = await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        const resultat = await service.update(
            campagne.id,
            lot.id,
            {
            nom: 'iPhone',
            probabilite: 30,
            stock: 10,
            },
        );

        expect(resultat.nom).toBe('iPhone');
        expect(resultat.probabilite).toBe(30);
        expect(resultat.stock).toBe(10);
    });

    it("Refuser la modification d'un lot avec un stock inférieur ou égal à zéro", async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        const lot = await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        await expect(
            service.update(campagne.id, lot.id, { stock: 0 }),
        ).rejects.toThrow(BadRequestException);

        await expect(
            service.update(campagne.id, lot.id, { stock: -5 }),
        ).rejects.toThrow(BadRequestException);
    });

    it("Refuser la modification d'un lot avec une probabilité invalide", async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        const lot = await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        await expect(
            service.update(campagne.id, lot.id, {
            probabilite: -10,
            }),
        ).rejects.toThrow(BadRequestException);

        await expect(
            service.update(campagne.id, lot.id, {
            probabilite: 110,
            }),
        ).rejects.toThrow(BadRequestException);
    });

    it('Refuser la modification avec un nom déjà utilisé dans la campagne', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        const lot2 = await service.create(
            {
            nom: 'Ordinateur',
            probabilite: 30,
            stock: 3,
            },
            campagne.id,
        );

        await expect(
            service.update(campagne.id, lot2.id, {
            nom: 'Téléphone',
            }),
        ).rejects.toThrow(ConflictException);
    });

    it('Refuser une modification si la somme des probabilités dépasse 100 %', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        await service.create(
            {
            nom: 'Téléphone',
            probabilite: 40,
            stock: 5,
            },
            campagne.id,
        );

        const lot2 = await service.create(
            {
            nom: 'Ordinateur',
            probabilite: 35,
            stock: 3,
            },
            campagne.id,
        );

        await expect(
            service.update(campagne.id, lot2.id, {
            probabilite: 70,
            }),
        ).rejects.toThrow(BadRequestException);
    });

    it('Supprimer logiquement un lot existant', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        const lot = await service.create(
            {
            nom: 'Téléphone',
            probabilite: 20,
            stock: 5,
            },
            campagne.id,
        );

        await service.remove(campagne.id, lot.id);

        const lotNormal = await dataSource
            .getRepository(Lot)
            .findOneBy({ id: lot.id });

        const lotSupprime = await dataSource
            .getRepository(Lot)
            .findOne({
            where: { id: lot.id },
            withDeleted: true,
            });

        expect(lotNormal).toBeNull();
        expect(lotSupprime).not.toBeNull();
        expect(lotSupprime?.deletedAt).not.toBeNull();
    });

    it('Refuser la suppression d’un lot inexistant', async () => {
        const campagne = await dataSource.getRepository(Campagne).save({
            titre: 'Campagne Noël',
            date_debut: new Date('2026-12-01'),
            date_fin: new Date('2026-12-31'),
            probabilite_perte: 100,
        });

        await expect(
            service.remove(campagne.id, 'identifiant-inexistant'),
        ).rejects.toThrow(NotFoundException);
    });
    
    afterAll(async () => {
        await moduleRef.close();
    });
})