import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  providers: [UserService],
  controllers: [UserController],
  exports: [UserService],
  imports:[AuthModule]
})
export class UserModule {}
