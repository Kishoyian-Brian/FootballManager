import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { FixturesService } from './fixtures.service.js';
import { QueryFixturesDto } from './dto/query-fixtures.dto.js';

@Controller('fixtures')
export class FixturesController {
    constructor(
        private readonly fixtureService:FixturesService
    ){}

    @Get()
    findAll(@Query() query:QueryFixturesDto){
        return this.fixtureService.findAll(query)
    }

    @Get(':id')
    findOne(
        @Param('id',ParseUUIDPipe) id:string
    ){
        return this.fixtureService.findOne(id)
    }


}
