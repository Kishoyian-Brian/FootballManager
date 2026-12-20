import { EventType } from "../../generated/prisma/enums.js"

export class CreateMatchEventDto{
    fixtureId:string
    type:EventType
    extraMinute?:number
    description:string
}