import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryMatchEventsDto } from './dto/query-match-events.dto.js';

@Injectable()
export class MatchEventsService {
    constructor(
        private readonly prisma:PrismaService
    ){}

    async findAll(query:QueryMatchEventsDto){
        const{
            fixtureId,
            type,
            page =1 ,
            limit =20
        }=query

        const where ={
            ...(fixtureId && {fixtureId}),
            ...(type && {type})
        }

        const skip = (page -1)*limit

        const[event,total] = await Promise.all([
            this.prisma.matchEvent.findMany({
                where,
                include:{
                    fixture:{
                        include:{
                            homeTeam:true,
                            awayTeam:true,
                            season:{
                                include:{
                                    competition:true
                                }
                            }
                        }
                    }
                },
                orderBy:[
                    {minute:'asc'},
                    {extarMinute:'asc'},
                    {id:'asc'}
                ],
                skip,
                take:limit
            }),

            this.prisma.matchEvent.count({where})
        ])

        return{
            data:event,
            pagination:{
                total,
                page,
                limit,
                totalPages:Math.ceil(total/limit),
                hasNextPage:page *limit<total,
                hasPreviousPage:page>1
            }
        }


    }
}
