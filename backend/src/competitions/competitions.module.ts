import { Module } from '@nestjs/common';
import { CompetitionsService } from './competitions.service.js';
import { CompetitionsController } from './competitions.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  providers: [CompetitionsService],
  controllers: [CompetitionsController]
})
export class CompetitionsModule {}
