import { IsEnum, IsInt, IsOptional, IsString, IsUUID, Max, Min } from "class-validator"
import { EventType } from "../../generated/prisma/enums.js"
import { Type } from "class-transformer"

export class QueryMatchEventsDto{
    @IsString()
    @IsUUID()
    fixtureId?:string

    @IsOptional()
    @IsEnum(EventType)
    type?:EventType

    @IsOptional()
    @Type(()=>Number)
    @IsInt()
    @Min(1)
    page = 1

        @IsOptional()
    @Type(()=>Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit = 20
}