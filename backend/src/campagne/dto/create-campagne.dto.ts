import { ArrayNotEmpty, IsArray, IsDate, IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { CreateLotDto } from "../../lot/dto/create-lot.dto.js";
import { Type } from "class-transformer";

export class CreateCampagneDto {
    @IsString()
    @IsNotEmpty()
    titre!:string

    @IsNotEmpty()
    @IsDate()
    @Type(() => Date)
    date_debut!:Date

    @IsNotEmpty()
    @IsDate()
    @Type(() => Date)
    date_fin!:Date

    @IsArray()
    @ArrayNotEmpty()
    @Type(()=>CreateLotDto)
    lots!:CreateLotDto[]
}
