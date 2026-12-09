import { Module } from '@nestjs/common';
import { FootballDataController } from './football-data.controller.js';
import { FootballDataService } from './football-data.service.js';
import {ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from '../auth/auth.module.js';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports:[
    AuthModule,HttpModule.registerAsync({
      imports:[ConfigModule],
      inject:[ConfigService],
      useFactory:(config:ConfigService)=>({
        baseURL:config.getOrThrow<string>(
          'API_FOOTBAL_BASE_URL'
        ),timeout:1000,
        maxRedirect:3,
        headers:{
          'x-apisports-key':config.getOrThrow<string>('API_FOOTBALL_KEY')
        }
      })
    })
  ],
  controllers: [FootballDataController],
  providers: [FootballDataService]
})
export class FootballDataModule {}
