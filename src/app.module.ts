import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PatientsModule } from './patients/patients.module.js';
import { PrismaModule } from './prisma.module.js';
import { ConfigModule } from '@nestjs/config';
// import { ProvidersModule } from './providers/providers.module.js';
import { AppointmentsModule } from './appointments/appointments.module.js';
import { RequestLoggerMiddleware } from './common/middleware/request-logger.middleware.js';
import { PatientsController } from './patients/patients.controller.js';
// import { ProvidersController } from './providers/providers.controller.js';
import { AppointmentsController } from './appointments/appointments.controller.js';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor.js';
import { TransformResponseInterceptor } from './common/interceptors/transform-response.interceptor.js';
import { DoctorsModule } from './doctors/doctors.module.js';
import { DepartmentsModule } from './departments/departments.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    PatientsModule,
    AppointmentsModule,
    DoctorsModule,
    DepartmentsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_INTERCEPTOR, useClass: TransformResponseInterceptor },
  ],
})

// Application level middleware. MiddlewareConsumer is an object it used to register the middleware
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes(
      PatientsController,
      AppointmentsController,
    );

    // prevents form  specific routes.
    // .exclude('auth/login')

    // Apply middleware specific routes and method
    // .forRoutes({
    //   path: 'providers',
    //   method: RequestMethod.POST,
    // });

    // Apply middleware to remaining routes
    // .forRoutes('*');
  }
}
