import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateLotDto {
    @IsString()
    @IsNotEmpty()
    nom!:string

    @IsInt()
    @Min(1)
    stock!:number

    @IsNumber()
    @IsNotEmpty()
    probabilite!:number
}