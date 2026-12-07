import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { PrismaService } from "../../prisma/prisma.service.js";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        config: ConfigService,
        private prisma: PrismaService
    ){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: config.getOrThrow<string>('JWT_SECRET')
        })
    }

    async validate(payload: {sub: string}){
        const user = await this.prisma.user.findUnique({
            where: {
                id: payload.sub
            },
            select : {
                id: true,
                username: true,
                email: true,    
            role: true,
            createdAt: true,
            isActive: true
            }
        })
        if (!user) {
            throw new Error('User not found');
        }
        return user;
    }
}