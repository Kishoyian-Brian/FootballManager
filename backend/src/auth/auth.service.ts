import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
       private prisma: PrismaService,
       private jwtService: JwtService
    ) {}

    async register(dto: RegisterDto){
        const existingUser = await this.prisma.user.findFirst({
            where: {
                OR:[
                    { email: dto.email },
                    { username: dto.name }
                ]
            }
        })

        if(existingUser){
            throw new ConflictException('User with this email or username already exists');
        }

        const hashedPassword = await bcrypt.hash(dto.password, 12);
        const INITAL_CREDIT =100n;

        const user = await this.prisma.user.create({
            data: {
                username: dto.name,
                email: dto.email,
                password: hashedPassword,

                wallet:{
                    create: {
                        balance:INITAL_CREDIT,

                        transactions: {
                            create: {
                                type: 'INITIAL_CREDIT',
                                amount:INITAL_CREDIT,
                                description:'Welcome Bonus'
                            }
                        }
                    }
                }
            },

            select: {
                id: true,
                username: true,
                email: true,
                role: true,
                createdAt: true,
            }
        })
        return {
            message : 'User registered successfully',
            user
        }
    }

    async login(dto: LoginDto){
        const user = await this.prisma.user.findUnique({
            where: {
                email: dto.email
            }
        })

        if(!user || !user.isActive){
            throw new UnauthorizedException('Invalid credentials');
        }

        const passwordMatch = await bcrypt.compare(dto.password, user.password);

        if(!passwordMatch){
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { sub: user.id, username: user.username, role: user.role };

        const accesstoken = this.jwtService.sign(payload);        

        return {
            message: 'Login successful',
            accesstoken,
            user:{
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt
            }
        };
    }
}
