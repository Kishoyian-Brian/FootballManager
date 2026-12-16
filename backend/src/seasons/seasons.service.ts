import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { QuerySeasonsDto } from './dto/query-seasons.dto.js';
import { contains } from 'class-validator';

@Injectable()
export class SeasonsService {

    constructor(
        private readonly prisma:PrismaService
    ){}

    async findAll(query:QuerySeasonsDto){

        const {search, competitionId,isCurrent,page=1,limit=20}=query

        const where = {
            ...(search && {
                name:{
                    contains:search
                }
            }),
            ...(competitionId && {
                competitionId
            }),
            ...(isCurrent !== undefined &&{
                isCurrent
            })
        }

        const skip = (page-1)*limit

        const [seasons, total] = await Promise.all([
            this.prisma.season.findMany({
                where,
                include:{
                    competition:true
                },
                orderBy:{
                    startdate:'desc'
                },
                skip,
                take:limit
            }),
            this.prisma.season.count({where})
        ])
        return{
            data: seasons,
            pagination:{
                total,
                page,
                limit,
                totalPages:Math.ceil(total/limit),
                hasNextPage:page*limit<total,
                haspreviousPage:page>1
            }
        }

    }

    async findOne(id:string){
        const season = await this.prisma.season.findUnique({
               where:{id},
               include:{
                competition:true
               }
        })
        if(!season){
            throw new NotFoundException('Season Not Found')
        }
        return season
    }


}
