var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module, } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PatientsModule } from './patients/patients.module.js';
import { PrismaModule } from './prisma.module.js';
import { ConfigModule } from '@nestjs/config';
import { ProvidersModule } from './providers/providers.module.js';
import { AppointmentsModule } from './appointments/appointments.module.js';
import { RequestLoggerMiddleware } from './common/middleware/request-logger.middleware.js';
import { PatientsController } from './patients/patients.controller.js';
import { ProvidersController } from './providers/providers.controller.js';
import { AppointmentsController } from './appointments/appointments.controller.js';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor.js';
import { TransformResponseInterceptor } from './common/interceptors/transform-response.interceptor.js';
let AppModule = class AppModule {
    configure(consumer) {
        consumer
            .apply(RequestLoggerMiddleware)
            .forRoutes(PatientsController, ProvidersController, AppointmentsController);
    }
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({ isGlobal: true }),
            PrismaModule,
            PatientsModule,
            ProvidersModule,
            AppointmentsModule,
        ],
        controllers: [AppController],
        providers: [
            AppService,
            { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
            { provide: APP_INTERCEPTOR, useClass: TransformResponseInterceptor },
        ],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map