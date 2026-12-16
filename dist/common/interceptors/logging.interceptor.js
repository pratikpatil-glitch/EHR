var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var LoggingInterceptor_1;
import { Injectable, Logger, } from '@nestjs/common';
import { finalize, tap } from 'rxjs';
let LoggingInterceptor = LoggingInterceptor_1 = class LoggingInterceptor {
    logger = new Logger(LoggingInterceptor_1.name);
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const method = request.method;
        const url = request.url;
        const startTime = Date.now();
        console.log('\n\n --------- LoggingInterceptor ----------');
        this.logger.log(`Incoming Request: ${method} ${url}`);
        return next.handle().pipe(tap((data) => {
            this.logger.log(`controller executed : ${method} ${url}`);
        }), finalize(() => {
            const duration = Date.now() - startTime;
            this.logger.log(`Request completed: ${method} ${url} - ${duration}ms`);
        }));
    }
};
LoggingInterceptor = LoggingInterceptor_1 = __decorate([
    Injectable()
], LoggingInterceptor);
export { LoggingInterceptor };
//# sourceMappingURL=logging.interceptor.js.map