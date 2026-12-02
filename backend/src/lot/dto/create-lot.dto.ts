import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateLotDto {
    @IsString()
    @IsNotEmpty()
    nom!:string

    @IsNumber()
    @IsNotEmpty()
    probabilite!:number
}