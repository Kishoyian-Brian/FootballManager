import { Controller,Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { CompetitionsService } from './competitions.service.js';
import { QueryCompetitonsDto } from './dto/query-competiton.dto.js';

@Controller('competitions')
export class CompetitionsController {

    constructor(
        private readonly compService: CompetitionsService
    ){}

    @Get()
    findAll(@Query() query:QueryCompetitonsDto){
         return this.compService.findAll(query)
    }

    @Get(':id')
    findOne(
        @Param('id',ParseUUIDPipe) id:string
    ){
         return this.compService.findOne(id)
    }


}
