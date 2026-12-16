import { createParamDecorator } from '@nestjs/common';
export const CurrentUser = createParamDecorator((data, context) => {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return data;
});
//# sourceMappingURL=current-user.decorator.js.map