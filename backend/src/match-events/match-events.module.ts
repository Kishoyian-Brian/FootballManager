import { Module } from '@nestjs/common';
import { MatchEventsService } from './match-events.service.js';
import { MatchEventsController } from './match-events.controller.js';

@Module({
  providers: [MatchEventsService],
  controllers: [MatchEventsController]
})
export class MatchEventsModule {}
