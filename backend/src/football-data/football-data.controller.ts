import { BadGatewayException, Controller, Query } from '@nestjs/common';
import { FootballDataService } from './football-data.service.js';
import { Get } from '@nestjs/common';

@Controller('football-data')
export class FootballDataController {
    constructor(
        private readonly dataService:FootballDataService
    ){}

    @Get('status')
        getStatus(){
            return this.dataService.getAccountStatus()
        }
    
    @Get('leagues')
    getLeagues(@Query('search') search?:string){
        if(search && search.trim().length < 3){
            throw new BadGatewayException('Must COntain Atleat 3 Letters')
        }
        return this.dataService.getLeagues(search?.trim())
    }    
    
}
