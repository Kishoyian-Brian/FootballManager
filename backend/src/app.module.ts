// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UserModule } from './user/user.module.js';
import { WalletModule } from './wallet/wallet.module.js';
import { FootballDataModule } from './football-data/football-data.module.js';
import { CompetitonsModule } from './competitons/competitons.module.js';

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
    CompetitonsModule,
  ],
})
export class AppModule {}
