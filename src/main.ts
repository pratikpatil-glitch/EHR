import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { readFileSync } from 'fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Helmet Security Middleware
  app.use(helmet());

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
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
