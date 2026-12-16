import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { finalize, Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    const request = context.switchToHttp().getRequest();

    const method = request.method;
    const url = request.url;

    const startTime = Date.now();

    console.log('\n\n --------- LoggingInterceptor ----------');
    this.logger.log(`Incoming Request: ${method} ${url}`);

    return next.handle().pipe(
      tap((data) => {
        this.logger.log(`controller executed : ${method} ${url}`);
      }),

      finalize(() => {
        const duration = Date.now() - startTime;

        this.logger.log(`Request completed: ${method} ${url} - ${duration}ms`);
      }),
    );
  }
}
