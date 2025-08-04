import { NestFactory } from '@nestjs/core';
import { TestServiceModule } from './test-service.module';

async function bootstrap() {
  const app = await NestFactory.create(TestServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
