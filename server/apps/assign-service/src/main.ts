import { NestFactory } from '@nestjs/core';
import { AssignServiceModule } from './assign-service.module';

async function bootstrap() {
  const app = await NestFactory.create(AssignServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
