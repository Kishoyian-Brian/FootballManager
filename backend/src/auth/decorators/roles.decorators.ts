import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../generated/prisma/client.js';

export const ROLE_KEY = 'role';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLE_KEY, roles);
