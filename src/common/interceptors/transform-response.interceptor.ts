import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable, timestamp } from 'rxjs';

@Injectable()
export class TransformResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        console.log(
          '\n\n ---------  Transform Response Interceptor ----------',
        );
        return {
          success: true,
          message: 'Reguest successsful',
          data: data,
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}
