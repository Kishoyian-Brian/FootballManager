import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core/services/index.js";
import { ROLE_KEY } from "../decorators/roles.decorators.js";
import { UserRole } from "../../generated/prisma/browser.js";

@Injectable()
export class RoleGuard implements CanActivate {
    
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = 
            this.reflector.getAllAndOverride<UserRole[]>(
                ROLE_KEY,
                [context.getHandler(), context.getClass()]
            )

            if(!requiredRoles || requiredRoles.length === 0){
                return true;
            }

            const request = context.switchToHttp().getRequest();
            const user = request.user;

            if(!user || requiredRoles.includes(user.role)){
                throw new ForbiddenException('You do not have permission to access this resource');
            }

            return true;
    }
   
}