import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { UserService } from './user.service.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { Roles } from '../auth/decorators/roles.decorators.js';
import { UserRole } from '../generated/prisma/browser.js';
import { RoleGuard } from '../auth/guards/roles.guard.js';
import { parse } from 'path';
import { UpdateUserStatusDto } from './dto/update-user-status.js';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
    constructor(private readonly userService: UserService) {}

    //Current User Profile
    @Get('me')
    getMyProfile(@Req() req: any) {
        return this.userService.getMyProfile(req.user.id);
    }

    //Update Current User Profile
    @Patch('me')
    updateMyProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
        return this.userService.updateMyProfile(req.user.id, dto);
    }

    //Get All Users (Admin only)
    @Get()
    @UseGuards(RoleGuard)
    @Roles(UserRole.ADMIN)
    getAllUsers() {
        return this.userService.getAllUsers();
    }

    //Get user by ID(admin only)
    @Get(':id')
    @UseGuards(RoleGuard)
    @Roles(UserRole.ADMIN)
    getUserById(
        @Param('id', ParseUUIDPipe) id: string,
    ){
        return this.userService.getUserById(id)
    }
    //Update user statuis (admin only)
    @Patch(':id/status')
    @UseGuards(RoleGuard)
    @Roles(UserRole.ADMIN)
    updateUserStatus(
        @Param('id',ParseUUIDPipe) id: string,
        @Body() dto: UpdateUserStatusDto
    ){
         return this.userService.updateUserStatus(id, dto)
    }


}
