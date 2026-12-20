// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UserModule } from './user/user.module.js';
import { WalletModule } from './wallet/wallet.module.js';
import { FootballDataModule } from './football-data/football-data.module.js';
import { CompetitionsModule } from './competitions/competitions.module.js';
import { SeasonsModule } from './seasons/seasons.module.js';
import { TeamsModule } from './teams/teams.module.js';
import { FixturesModule } from './fixtures/fixtures.module.js';
import { MatchEventsModule } from './match-events/match-events.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    PrismaModule,
    AuthModule,
    UserModule,
    WalletModule,
    FootballDataModule,
    CompetitionsModule,
    SeasonsModule,
    TeamsModule,
    FixturesModule,
    MatchEventsModule,
  ],
})
export class AppModule {}
