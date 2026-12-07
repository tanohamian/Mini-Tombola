import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateParticipationDto } from './dto/create-participation.dto.js';
import { UpdateParticipationDto } from './dto/update-participation.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { And, DataSource, LessThan, MoreThan, MoreThanOrEqual, Repository } from 'typeorm';
import { Participation } from './entities/participation.entity.js';
import { Campagne } from '../campagne/entities/campagne.entity.js';
import { Lot } from '../lot/entities/lot.entity.js';

@Injectable()
export class ParticipationService {
  constructor(
    @InjectRepository(Participation) private readonly participationRepository:Repository<Participation>, 
    @InjectRepository(Campagne) private readonly campagneRepository:Repository<Campagne>, 
    @InjectRepository(Lot) private readonly lotRepository:Repository<Lot>,
    private readonly dataSource:DataSource 
  ){}

  async create(createParticipationDto: CreateParticipationDto,campagneId:string) {

    return await this.dataSource.transaction(async (manager)=>{

      const participationRepository = manager.getRepository(Participation);
      const campagneRepository = manager.getRepository(Campagne);
      const lotRepository = manager.getRepository(Lot);

      const campagne = await campagneRepository.findOne({
        where:{
          id:campagneId
        }, 
        relations:{
          participations:true
        }
      })

      if(!campagne){
        throw new NotFoundException("Cette campagne n'existe pas")
      }

      const maintenant = new Date()

      if(maintenant<campagne.date_debut || maintenant>=campagne.date_fin){
        throw new BadRequestException("Cette campagne n'est pas active")
      }


      const debutJournee = new Date(maintenant)
      debutJournee.setUTCHours(0,0,0,0)

      const finJournee = new Date(debutJournee)
      finJournee.setUTCDate(finJournee.getUTCDate()+1)

      const participationExist = await participationRepository.findOne({
        where:{
          numero_participant:createParticipationDto.numero_participant,
          date_participation:And(MoreThanOrEqual(debutJournee),LessThan(finJournee)),
          campagne:{
            id:campagneId
          }
        }
      })
      if(participationExist){
        throw new ConflictException("Vous avez déja participé à cette campagne aujourd'hui")
      }

      const particpantsJournee = await participationRepository.count({
        where:{
          date_participation:And(MoreThan(debutJournee),LessThan(finJournee)),
          campagne:{
            id:campagneId
          }
        }
      })


      const lotsDisponibles = await lotRepository.find({
        where:{
          campagne:{
            id:campagneId
          },
          stock:MoreThan(0)
        }
      })

      if(lotsDisponibles.length === 0){
        throw new NotFoundException("Aucun lot disponible dans cette campagne")
      }

      const probabiliteTotal = lotsDisponibles.reduce(
        (total, lot) => total + lot.probabilite,
        0,
      );

      if (probabiliteTotal > 100) {
        throw new BadRequestException(
          "La somme des probabilités dépasse 100 %.",
        );
      }

      let lotGagne: Lot | null = null;
      const estDixiemeParticipant = particpantsJournee === 9

      if(estDixiemeParticipant){
        const indexAleatoire = Math.floor(
          Math.random() * lotsDisponibles.length
        )
        lotGagne = lotsDisponibles[indexAleatoire]
      }else{
      const nombreAleatoire = Math.random() * 100;


      let limite = 0;
     

     
      for (const lot of lotsDisponibles) {
        const limiteSuperieure = limite + lot.probabilite;

        if (
          nombreAleatoire >= limite &&
          nombreAleatoire < limiteSuperieure
        ) {
          lotGagne = lot;
          break;
        }

        limite = limiteSuperieure;
      }
      }

      

      

      if (lotGagne) {

        const resultat = await lotRepository.update(
          {
            id:lotGagne.id,
            stock:MoreThan(0)
          },
          {
            stock:() => 'stock - 1'
          }
        )

        if (resultat.affected === 0) {
          throw new ConflictException(
            "Ce lot n'est malheureusement plus disponible.",
          );
        }
      }


    

      const nouvelleParticipation = participationRepository.create({
        nom_participant: createParticipationDto.nom_participant,
        numero_participant: createParticipationDto.numero_participant,
        date_participation: maintenant,
        campagne,
        lot: lotGagne,
      });

      await participationRepository.save(nouvelleParticipation);

      
       const lotsRestants = await lotRepository.find({
        where: {
          campagne: {
            id: campagneId,
          },
          stock: MoreThan(0),
        },
      });
      

      const nouvelleProbabiliteTotal = lotsRestants.reduce(
        (total, lot) => total + lot.probabilite,
        0,
      );
      const nouvelleProbabilitePerte = 100 - nouvelleProbabiliteTotal;
      
      await campagneRepository.update(campagneId, {
        probabilite_perte: nouvelleProbabilitePerte,
      });

      

      return {
        id:nouvelleParticipation.id,
        nom_participant:nouvelleParticipation.nom_participant,
        lot:lotGagne ?{
          nom: lotGagne.nom
        }:null
      }

    })

  }

  findAll() {
    return `This action returns all participation`;
  }

  findOne(id: number) {
    return `This action returns a #${id} participation`;
  }

  update(id: number, updateParticipationDto: UpdateParticipationDto) {
    return `This action updates a #${id} participation`;
  }

  remove(id: number) {
    return `This action removes a #${id} participation`;
  }
}
