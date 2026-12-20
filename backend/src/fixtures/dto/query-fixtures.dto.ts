import { Type, } from "class-transformer"
import { FixtureStatus } from "../../generated/prisma/enums.js"
import { IsDateString, IsEnum, IsInt, IsOptional, IsUUID, Max, Min } from "class-validator"

export class QueryFixturesDto{
    @IsOptional()
    @IsUUID()
    seasonId?:string

    @IsOptional()
    @IsUUID()
    teamId?:string

    @IsOptional()
    @IsUUID()
    competitionId?:string

    @IsOptional()
    @IsEnum(FixtureStatus)
    status?:FixtureStatus

    @IsOptional()
    @IsDateString()
    from?:string
    
    @IsOptional()
    @IsDateString()
    to?:string

    @IsOptional()
    @Type(() =>Number)
    @Min(1)
    @IsInt()
    @Max(100)
    page=1
    
    @IsOptional()
    @Type(()=>Number)
    @IsInt()
    @Max(100)
    @Min(1)
    limit=20
}