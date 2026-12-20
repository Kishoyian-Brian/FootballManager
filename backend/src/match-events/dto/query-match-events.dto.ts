import { EventType } from "../../generated/prisma/enums.js"

export class QueryMatchEventsDto{
    fixtureId:string
    type?:EventType
    page = 1
    limit = 20
}