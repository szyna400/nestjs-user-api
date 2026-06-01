import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { AuthGuard } from './guards/authentication.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser())
  app.useGlobalGuards(new AuthGuard())
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();