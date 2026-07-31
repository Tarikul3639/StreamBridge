import { NestFactory } from '@nestjs/core';
import { Logger, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  // Enable CORS with the frontend URL from the configuration
  app.enableCors({
    origin: configService.get<string>('app.frontendUrl'),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  // Enable versioning
  app.enableVersioning({
    type: VersioningType.URI,
    prefix: 'v',
    defaultVersion: '1',
  });
  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('StreamBridge API')
    .setDescription('API documentation for StreamBridge')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory());
  const port = configService.get<number>('app.port')!;
  await app.listen(port);

  // Log server start information
  const logger = new Logger('Bootstrap');
  logger.log(`🚀 Server running on http://localhost:${port}/v1`);
  logger.log(`📚 Swagger available at http://localhost:${port}/docs`);
  logger.log(`🟢 Health check available at http://localhost:${port}/v1/health`);
}
bootstrap();
