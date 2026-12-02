import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { CreateCampagneDto } from './dto/create-campagne.dto.js';
import { UpdateCampagneDto } from './dto/update-campagne.dto.js';
import { DataSource} from 'typeorm';
import { Campagne } from './entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';

@Injectable()
export class CampagneService {
  constructor(
    private readonly dataSource:DataSource
  ){}
  async create(createCampagneDto: CreateCampagneDto) {
    //verifier la présence d'un lot
    if(createCampagneDto.lots.length===0){
      throw new BadRequestException("Au moins un lot pour la création d'une campagne")
    }

    //Avoir la liste des noms et comparer pour voir s'il n'y a pas de nom double
    const nomMots = createCampagneDto.lots.map((lot)=>lot.nom.trim().toLowerCase())

     if(new Set(nomMots).size !== nomMots.length){
      throw new BadRequestException(
      'Deux lots ne peuvent pas avoir le même nom',
      );
     }

    //verifier si les probabilités des lots d'une campagne ne sont pas negatives ou supérieures à 100
    if(createCampagneDto.lots.some(lot=>lot.probabilite < 0 || lot.probabilite > 100)){
      throw new BadRequestException(
      'Chaque probabilité doit être comprise entre 0 et 100',
      );
    }
    //Avoir la probabilite totale des lots d'une campagne
    const totalProbabilite = createCampagneDto.lots.reduce(
      (total, lot) => total + lot.probabilite,
      0,
    );

    if (totalProbabilite > 100) {
      throw new BadRequestException(
        'La somme des probabilités dépasse 100 %',
      );
    }
     //calculer la probilite de perte
    const probabilitePerte = 100 - totalProbabilite;

    //comparer les deux de debut et de fin
    if (createCampagneDto.date_fin <= createCampagneDto.date_debut) {
      throw new BadRequestException(
        'La date de fin doit être supérieure à la date de début',
      );
    }

    return await this.dataSource.transaction(async (manager)=>{
      //verifier si la campagne existe
      const campagneExistante = await manager.findOne(Campagne,{
        where:{
          titre:createCampagneDto.titre,
          date_debut:createCampagneDto.date_debut,
          date_fin:createCampagneDto.date_fin
        }
      })

      if(campagneExistante){

        throw new ConflictException(
        'Une campagne portant ce titre existe déjà sur cette période',
        );

      }

      const nouvelleCampagne = await manager.save(manager.create(Campagne,{
        titre:createCampagneDto.titre,
        date_debut:createCampagneDto.date_debut,
        date_fin:createCampagneDto.date_fin,
        probabilite_perte:probabilitePerte
      }))

      await manager.save(
        createCampagneDto.lots.map(lot=>{
          manager.create(Lot,{
            ...lot,
            campagne:nouvelleCampagne
          })
        })
      )
      
      /*return await manager.findOne(Campagne,{
        where:{
          id:nouvelleCampagne.id
        },
        relations:{
          lots:true,
          participations:true
        }
      })*/
    })
    
  }

  findAll() {
    return `This action returns all campagne`;
  }

  findOne(id: number) {
    return `This action returns a #${id} campagne`;
  }

  update(id: number, updateCampagneDto: UpdateCampagneDto) {
    return `This action updates a #${id} campagne`;
  }

  remove(id: number) {
    return `This action removes a #${id} campagne`;
  }
}
