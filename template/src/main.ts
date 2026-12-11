import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configureSwagger } from './docs/swagger';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  configureSwagger(app);
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
