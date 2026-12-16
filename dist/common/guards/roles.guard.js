var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import { UserRole } from '../enums/user-role.enum.js';
import { ForbiddenException, Injectable, } from '@nestjs/common';
let RolesGuard = class RolesGuard {
    reflector;
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const requiredRoles = this.reflector.getAllAndOverride(ROLES_KEY, [context.getHandler(), context.getClass()]);
        console.log('\n\n --------- Roles Guard  ----------');
        console.log('requiredRoles: ', requiredRoles);
        if (!requiredRoles || requiredRoles.length === 0) {
            throw new ForbiddenException('No roles configured for this route');
        }
        const request = context.switchToHttp().getRequest();
        const userRole = request.headers['x-user-role'];
        console.log('userRole: ', userRole);
        if (!UserRole) {
            throw new ForbiddenException('User role is required');
        }
        const validRoles = Object.values(UserRole);
        console.log('validRoles: ', validRoles);
        if (!validRoles.includes(userRole)) {
            throw new ForbiddenException('Invalid user role');
        }
        const hasAccess = requiredRoles.includes(userRole);
        console.log('hasAccess: ', hasAccess);
        if (!hasAccess) {
            throw new ForbiddenException('you do not have permisssion to access this resource');
        }
        return true;
    }
};
RolesGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Reflector])
], RolesGuard);
export { RolesGuard };
//# sourceMappingURL=roles.guard.js.map