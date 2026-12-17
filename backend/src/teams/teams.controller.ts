import { Controller,Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { TeamsService } from './teams.service.js';
import { QueryTeamsDto } from './dto/query-teams.dto.js';

@Controller('teams')
export class TeamsController {
    constructor(
        private readonly teamsService:TeamsService
    ){}

    @Get()
    findAll(@Query() query:QueryTeamsDto){
        return this.teamsService.findAll(query)
    }

    @Get(':id')
    findOne(@Param('id',ParseUUIDPipe) id:string){
        return this.teamsService.findOne(id)
    }
}
