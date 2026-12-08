import { Module } from '@nestjs/common';
import { WalletController } from './wallet.controller.js';
import { WalletService } from './wallet.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports:[AuthModule,PrismaModule],
  exports:[WalletService],
  controllers: [WalletController],
  providers: [WalletService]
})
export class WalletModule {}
