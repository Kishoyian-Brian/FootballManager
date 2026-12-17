import { Module } from '@nestjs/common';
import { FixturesService } from './fixtures.service.js';
import { FixturesController } from './fixtures.controller.js';

@Module({
  providers: [FixturesService],
  controllers: [FixturesController]
})
export class FixturesModule {}
