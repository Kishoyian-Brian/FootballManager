import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryTeamsDto } from './dto/query-teams.dto.js';

@Injectable()
export class TeamsService {
    constructor(
        private readonly prisma:PrismaService
    ){}

    async findAll( query: QueryTeamsDto){
          const{
            search,
            countryCode,
            seasonId,
            page=1,
            limit=20
          }=query

          const where = {
            ...(search &&{
                name:{
                    contains:search
                }
            }),
            ...(countryCode&&{
                country:{
                    is:{
                        code:countryCode.toUpperCase()
                    }
                }
            }),
            ...(seasonId &&{
                seasons:{
                   
                        some:{
                            seasonId
                        }
                    
                }
            })
            
          }

          const skip =(page - 1) * limit;

          const [teams,total] = await Promise.all([
            this.prisma.team.findMany({
                where,
                include:{
                    country:true,
                    seasons:{
                        include:{
                            season:{
                                include:{
                                    competition:true
                                }
                            }
                        }
                    }
                },
                orderBy:{
                    name:'asc'
                },
                skip,
                take:limit
            }),
            this.prisma.team.count({where}),
          ])

          return {
            data:teams,
            pagination:{
                total,
                page,
                limit,
                totalPages:Math.ceil(total/limit),
                hasNextPage: page * limit<total,
                hasPreviousPage: page>1
            }
          }

    }

    async findOne(id:string){
        const team = await this.prisma.team.findUnique({
            where:{id},
            include:{
                country:true,
                seasons:{
                    include:{
                        season:{
                            include:{
                                competition:true,
                            },
                        },
                    },
                },
                players:true
            }
        })

        if(!team){
            throw new NotFoundException('Team Not Found')
        }

        return team
    }
}
