import { Type } from "class-transformer"
import { IsDate, IsOptional, IsString } from "class-validator"


export class UpdateCampagneDto{
    @IsString()
    @IsOptional()
    titre?:string
    
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    date_debut?:Date
    
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    date_fin?:Date
}
