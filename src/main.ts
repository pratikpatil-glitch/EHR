import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Register middleware globally
  app.use((req: any, res: any, next: any) => {
    console.log("---------> ", req.method, req.url);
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
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
