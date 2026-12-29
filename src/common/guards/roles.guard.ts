import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import { UserRole } from '../enums/user-role.enum.js';
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';


@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    console.log('\n\n --------- Roles Guard  ----------');
    console.log('requiredRoles: ', requiredRoles);

    if (!requiredRoles || requiredRoles.length === 0) {
      throw new ForbiddenException('No roles configured for this route');
    }

    const request = context.switchToHttp().getRequest();
    // console.log(context);

    const userRole = request.user?.role;
    console.log('userRole --> x-user-role : ', userRole);

    if (!userRole) {
      throw new ForbiddenException('User role is required');
    }

    const validRoles = Object.values(UserRole);
    console.log('validRoles: ', validRoles);

    if (!validRoles.includes(userRole as UserRole)) {
      throw new ForbiddenException('Invalid user role');
    }

    const hasAccess = requiredRoles.includes(userRole as UserRole);
    console.log('hasAccess: ', hasAccess);

    if (!hasAccess) {
      throw new ForbiddenException(
        'you do not have permisssion to access this resource',
      );
    }

    return true;
  }
}
