import { IsEnum, IsInt, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from "class-validator"
import { EventType } from "../../generated/prisma/enums.js"

export class CreateMatchEventDto{
    @IsUUID()
    fixtureId:string

    @IsEnum(EventType)
    type:EventType

    @IsInt()
    @IsOptional()
    @Min(0)
    @Max(150)
    minute:number

    @IsInt()
    @IsOptional()
    @Max(30)
    @Min(0)
    extraMinute?:number

    @IsOptional()
    @IsString()
    @MaxLength(500)
    description:string
}