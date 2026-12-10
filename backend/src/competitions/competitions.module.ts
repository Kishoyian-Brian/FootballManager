import { Module } from '@nestjs/common';
import { CompetitionsService } from './competitions.service.js';
import { CompetitionsController } from './competitions.controller.js';

@Module({
  providers: [CompetitionsService],
  controllers: [CompetitionsController]
})
export class CompetitionsModule {}
