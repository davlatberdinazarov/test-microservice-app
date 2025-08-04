import { NestFactory } from '@nestjs/core';
import { MaterialServiceModule } from './material-service.module';

async function bootstrap() {
  const app = await NestFactory.create(MaterialServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
