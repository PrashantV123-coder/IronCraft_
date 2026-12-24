import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import cookieParser = require('cookie-parser');
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: ['http://localhost:3000', 'https://iron-craft-gamma.vercel.app'], credentials: true });
  app.use(cookieParser());
  await app.listen(process.env.PORT || 4000);
}
bootstrap();
