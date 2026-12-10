import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryCompetitonsDto } from './dto/query-competiton.dto.js';
import { contains } from 'class-validator';

@Injectable()
export class CompetitionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryCompetitonsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;
    const where = {
      ...(query.saerch && {
        name: {
          contains: query.saerch.trim(),
        },
      }),
      ...(query.countryCode && {
        country: {
          is: {
            code: query.countryCode.toLocaleUpperCase(),
          },
        },
      }),
    };
    const [competitio, total] = await this.prisma.$transaction([
      this.prisma.competition.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          name: 'asc',
        },
        include: {
          country: true,
          seasons: {
            where: {
              isCurrent: true,
            },
            take: 1,
          },
        },
      }),
      this.prisma.competition.count({ where }),
    ]);
    return {
      data: CompetitionsService,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id:string){
    const competition = await this.prisma.competition.findUnique({
        where:{id},
        include:{
            country:true,
            seasons:{
                orderBy:{
                    startdate:'desc'
                }
            }
        }
    })

    if(!competition){
        throw new NotFoundException('Competition Not Found')
    }

    return competition


  }



}
