import { Type } from "class-transformer";
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from "class-validator";

export class QueryCompetitonsDto{
    @IsOptional()
    @IsString()
    @MaxLength(100)
    saerch?:string;

    @IsOptional()
    @IsString()
    @MaxLength(2)
    countryCode?:string;

    @IsOptional()
    @IsInt()
    @Type(()=>Number)
    @Min(1)
    @Max(100)
    page:number =1

    @IsOptional()
    @Type(()=>Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit:number=20
}