import { Controller, ParseUUIDPipe } from '@nestjs/common';
import { Get,Query,Param } from '@nestjs/common';
import { SeasonsService } from './seasons.service.js';
import { QuerySeasonsDto } from './dto/query-seasons.dto.js';

@Controller('seasons')
export class SeasonsController {
    constructor(private readonly seasonService: SeasonsService){}

    @Get()
    findAll(@Query() query: QuerySeasonsDto){
        return this.seasonService.findAll(query)
    }

    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe) id:string){
          return this.seasonService.findOne(id)
    }

}
