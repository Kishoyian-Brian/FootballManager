import { Controller, Get, Req } from '@nestjs/common';
import { WalletService } from './wallet.service.js';

@Controller('wallet')
export class WalletController {
    constructor(
        private readonly walletService:WalletService
    ){}

    @Get()
    getWallet(@Req() req:any){
        return this.walletService.getWallet(req.user.id)
    }

    @Get('transaction')
    getTransaction(@Req() req:any){
        return this.walletService.getTransactions(req.user.id)
    }


}
