import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { readFileSync } from 'fs';

import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Helmet Security Middleware
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          ...helmet.contentSecurityPolicy.getDefaultDirectives(),
          'script-src': ["'self'", "'unsafe-inline'"],
          'style-src': ["'self'", "'unsafe-inline'"],
        },
      },
    }),
  );

  // CORS
  app.enableCors({
    origin: ['http://localhost:1234', 'http://localhost:5678'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'], // frontend sends only JSON contend and JWT Bearer token request
  });

  // Register middleware globally
  app.use((req: any, res: any, next: any) => {
    console.log('---------> ', req.method, req.url);
    next();
  });

  // Enable validation for all incoming requests
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove the properties which is not available in DTO
      forbidNonWhitelisted: true, // Rejects extra fields
      transform: true, // converts plain JSON DATA into DTO class

      // other options
      // skipMissingProperties
      // stopAtFirstError
    }),
  );

  // Serve Swagger CSS and JS
  const currentDirectory = dirname(fileURLToPath(import.meta.url));
  app.use('/swagger-assets', express.static(join(currentDirectory, 'swagger')));

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('EHR API')
    .setDescription('API documentation for Hospital Management System')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  // Generate Swagger document
  const document = SwaggerModule.createDocument(app, config);

  // Open Swagger UI at /api-docs
  SwaggerModule.setup('api-docs', app, document, {
    customSiteTitle: 'EHR API Documentation',

    customCssUrl: '/swagger-assets/swagger.css',

    customJs: '/swagger-assets/swagger.js',

    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      displayRequestDuration: true,
    },
  });

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
