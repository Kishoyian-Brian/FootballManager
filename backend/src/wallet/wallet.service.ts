import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class WalletService {
    constructor( private readonly prisma: PrismaService){}

    async getWallet(userId: string){
        const wallet = await this.prisma.virtualWallet.findUnique({
            where : {userId}
        })

        if(!wallet){
            throw new NotFoundException('Wallet Not Found')
        }
        return{
            id:wallet.id,
            balance:wallet.balance.toString(),
            createdAt:wallet.createdAt,
            updatedAt:wallet.updatedAt
        }
    }

    async getTransactions(userId: string){
        const wallet = await this.prisma.virtualWallet.findUnique({
            where: {userId},
            include:{
                transactions:{
                    orderBy:{createdAt: 'desc'}
                }
            }
        })
         if(!wallet){
        throw  new NotFoundException('Wallet Not Found')
    }
    return wallet.transactions.map((transaction)=>({
        id: transaction.id,
        type: transaction.type,
        amount: transaction.amount.toString(),
        description:transaction.description,
        createdAt: transaction.createdAt
    }))

     
    }

   


}
