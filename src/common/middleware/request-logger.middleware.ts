import { Injectable, NestMiddleware, Logger } from '@nestjs/common';

import { Request, Response, NextFunction } from 'express';

// Injectable allows NestJS to manage this middleware.
@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  // Create a NestJS logger with a readable context name.
  private readonly logger = new Logger(RequestLoggerMiddleware.name);

  // use() is the main method of class-based middleware.
  use(req: Request, res: Response, next: NextFunction) {
    // console.log('REQUEST: ', req);
    // console.log('RESPONSE: ', res);

    const startTime = Date.now();

    // Listen for the response to finish.
    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const statusCode = res.statusCode;

      console.log('\n\n --------- Logging Middleware ----------');

      this.logger.log(`${req.method} | ${statusCode} | ${duration}ms`);
    });

    // Pass the request to the next middleware or NestJS pipeline.
    next();
  }
}
