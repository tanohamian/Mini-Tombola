import { Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsString } from "class-validator";

export class CreateParticipationDto {
    @IsString()
    @IsNotEmpty()
    nom_participant!:string

    @IsString()
    @IsNotEmpty()
    numero_participant!:string
}
