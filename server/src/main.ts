import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import dotenv from 'dotenv'
import path from 'path';

dotenv.config({
  path: path.resolve(process.cwd(), '../.env'),
});

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.SERVER_PORT ?? 3001,  '0.0.0.0');
}
bootstrap();
