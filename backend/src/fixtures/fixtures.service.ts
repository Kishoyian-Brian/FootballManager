import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryFixturesDto } from './dto/query-fixtures.dto.js';

@Injectable()
export class FixturesService {

    constructor(
        private readonly prisma: PrismaService
    ){}

    async findAll(query:QueryFixturesDto){
          const {
            seasonId,
            competitionId,
            teamId,
            status,
            from,
            to,
            page=1,
            limit=20
          } = query

          const fromDate = from ? new Date(from):undefined
          const toDate = to? new Date(to):undefined

          if(fromDate && toDate && fromDate.getTime()>toDate.getTime()){
            throw new BadRequestException(
                'The from Date cannot be later than the to date')
          }

          const where = {
            ...(seasonId && {seasonId}),
            ...(competitionId &&{
                season:{
                    is:{
                        competitionId
                    }
                }
            }),
            ...(teamId && {
                OR:[
                    {homeTaemId:teamId},
                    {awayTeamId:teamId}
                ]
            }),
            ...(status && {status}),
            ...((fromDate || toDate) && {
                kickoff:{
                    ...(fromDate && {
                        gte:fromDate
                    }),
                    ...(toDate &&{lte:toDate})
                }

            })
            
          }

          const skip = (page -1 ) * limit;
          const [fixtures , total] = await Promise.all([
            this.prisma.fixture.findMany({
                where,
                 include:{
                    homeTeam:true,
                    awayTeam:true,
                    season:{
                        include:{
                            competition:true
                        }
                    }
                 },
                 orderBy:{
                    kickoff:'asc'
                 },
                 skip,
                 take:limit
            }),
            this.prisma.fixture.count({where})
          ])

          return {
            data:fixtures,
            pagination:{
                total,
                page,
                limit,
                totalPages:Math.ceil(total/limit),
                hasNextPage:page * limit < total,
                hasPreviousPage: page > 1
            }
          }

          
    }

    async findOne(id:string){
        const fixture = await this.prisma.fixture.findUnique({
            where:{id},

            include:{
                homeTeam:true,
                awayTeam:true,

                season:{
                    include:{
                        competition:true
                    }
                },

                event:{
                    orderBy:{
                        minute:'asc'
                    }
                }
                
            }
        })

        if(!fixture){
            throw new NotFoundException('Fixture Not Found')
        }

        return fixture


}
}
