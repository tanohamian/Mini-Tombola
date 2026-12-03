
import { IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateLotDto {
    @IsOptional()
    @IsString()
    nom!:string

    @IsOptional()
    @IsNumber()
    probabilite!:number


    @IsOptional()
    @IsInt()
    stock!:number
}
