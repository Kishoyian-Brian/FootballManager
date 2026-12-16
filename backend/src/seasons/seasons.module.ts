import { Module } from '@nestjs/common';
import { SeasonsService } from './seasons.service.js';
import { SeasonsController } from './seasons.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  providers: [SeasonsService],
  controllers: [SeasonsController]
})
export class SeasonsModule {}
