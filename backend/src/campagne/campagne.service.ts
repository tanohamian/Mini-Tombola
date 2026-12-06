import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateCampagneDto } from './dto/update-campagne.dto.js';
import { DataSource, Repository} from 'typeorm';
import { Campagne } from './entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCampagneDto } from './dto/create-campagne.dto.js';

@Injectable()
export class CampagneService {
  constructor(
    @InjectRepository(Campagne) private readonly campagneRepository:Repository<Campagne>,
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
    //verifier si les stocks des lots ne sont pas négatifs
    if(createCampagneDto.lots.some(lot=>lot.stock<=0)){
      throw new BadRequestException(
      'Chaque lot doit avoir un stock supérieur à zéro',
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

    //verifier si les stocks des lots ne sont pas négatifs
    if(createCampagneDto.lots.some(lot=>lot.stock<=0)){
      throw new BadRequestException(
        'Le stock de chaque lot doit être supérieur à zéro'
      )
    }

   
    //comparer les deux de debut et de fin
    if (createCampagneDto.date_fin <= createCampagneDto.date_debut) {
      throw new BadRequestException(
        'La date de fin doit être supérieure à la date de début',
      );
    }

      //calculer la probabilité de perte
    const probabilitePerte = 100 - totalProbabilite;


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
      //créer une campagne
      const nouvelleCampagne = await manager.save(manager.create(Campagne,{
        titre:createCampagneDto.titre,
        date_debut:createCampagneDto.date_debut,
        date_fin:createCampagneDto.date_fin,
        probabilite_perte:probabilitePerte
      }))

      //créer les lots d'une campagne
      await manager.save(
        createCampagneDto.lots.map(lot=>
          manager.create(Lot,{
            ...lot,
            campagne:nouvelleCampagne
          })
        )
      )
      
     return await manager.findOne(Campagne,{
        where:{
          id:nouvelleCampagne.id
        },
        relations:{
          lots:true,
          participations:true
        }
      })
    })
    
  }

  async findAll() {
    const campagnes = await this.campagneRepository.find({
      relations: {
        participations: true,
      },
    });

  return campagnes.map((campagne) => ({
    id: campagne.id,
    titre: campagne.titre,
    date_debut: campagne.date_debut,
    date_fin: campagne.date_fin,
    nombre_participations: campagne.participations.length,
  }));
  }

  async findOne(id: string) {
    const campagne = await this.campagneRepository.findOne({
      where:{
        id:id
      },
      relations:{
        lots:true,
        participations:true
      }
    })
    if(!campagne){
      throw new NotFoundException("cette campagne n'existe pas")
    }
    return campagne;
  }

  async update(id: string, updateCampagneDto: UpdateCampagneDto) {
     const campagne = await this.campagneRepository.findOne({
      where:{
        id:id
      },
      relations:{
        lots:true,
        participations:true
      }
    })
     if(!campagne){
      throw new NotFoundException("cette campagne n'existe pas")
    }
    const dateDebut = updateCampagneDto.date_debut ?? campagne.date_debut;
    const dateFin = updateCampagneDto.date_fin ?? campagne.date_fin;
    if (dateFin <= dateDebut) {
      throw new BadRequestException(
        'La date de fin doit être supérieure à la date de début',
      );
    }
   

    Object.assign(campagne,updateCampagneDto)
    await this.campagneRepository.save(campagne)
    return campagne
  }

  
  async remove(id: string) {
     const campagne = await this.campagneRepository.findOne({
      where:{
        id:id
      },
      relations:{
        lots:true,
        participations:true
      }
    })
    if(!campagne){
      throw new NotFoundException("cette campagne n'existe pas")
    }
    await this.campagneRepository.softRemove(campagne)
    return {message:'campagne supprimée'}
  }

  async statistique(id:string){
    const campagne = await this.campagneRepository.findOne({
      where:{
        id:id
      },
      relations:{
        lots:true,
        participations:{
          lot:true
        }
      }
    })
    if(!campagne){
      throw new NotFoundException("cette campagne n'existe pas")
    }

    const nombre_participation = campagne.participations.length
    const nombre_gain = campagne.participations.filter(partcip=>partcip.lot !== null).length
    const stock_restant = campagne.lots.map(lot=>{
      return {
        nom:lot.nom,
        stock_restant : lot.stock
      }
    }
    )

    return {
      participation:nombre_participation,
      gain:nombre_gain,
      stock_restant
    }
  }
}
