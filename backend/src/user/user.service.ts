import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { UpdateUserStatusDto } from './dto/update-user-status.js';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // Get Authenticated User
  async getMyProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        isActive: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  // Update the current authenticated user profile
  async updateMyProfile(userId: string, dto: UpdateProfileDto) {
    try {
      return await this.prisma.user.update({
        where: { id: userId },
        data: dto,
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          createdAt: true,
          updatedAt: true,
          isActive: true,
        },
      });
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'P2002') {
        throw new ConflictException('Username already exists');
      }

      if (error instanceof Error && 'code' in error && error.code === 'P2025') {
        throw new NotFoundException('User not found');
      }
      throw error;
    }
  }

  // Get all users (Admin only)
  async getAllUsers(){
    return this.prisma.user.findMany({
        select: {
            id: true,
            username: true,
            email: true,
            role: true, 
            createdAt: true,
            isActive: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    })
  }

  //Get a specific user (Admin only)
   async getUserById(userId: string){
     const user = await this.prisma.user.findUnique({
        where: {id: userId},
        select: {
            id: true,
            username: true,
            email: true,
            role: true,
            createdAt: true,
            updatedAt: true,
            isActive: true
        }
     })

     if(!user){
        throw new NotFoundException('User not found');
     }
     return user;
   }


   //Activate user or deactivate a user(Admin only)
    async updateUserStatus(
        userId: string,
        dto: UpdateUserStatusDto    
    ){
        try{
            return await this.prisma.user.update({
                where:{id: userId},
                data: {
                    isActive: dto.isActive
                },
                select: {
                    id: true,
                    username: true,
                    email: true,
                    isActive: true,
                    role: true,
                },
            })
        }catch(error){
            if (error instanceof Error && 'code' in error && error.code === 'P2025') {
                throw new NotFoundException('User not found');
              }
              throw error;
    }

    }

}
