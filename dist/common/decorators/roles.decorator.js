import { SetMetadata } from "@nestjs/common";
export const ROLES_KEY = 'roles';
export const Roles = (...roles) => {
    return SetMetadata(ROLES_KEY, roles);
};
//# sourceMappingURL=roles.decorator.js.map