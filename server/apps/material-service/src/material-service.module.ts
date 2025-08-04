import { Module } from '@nestjs/common';
import { MaterialServiceController } from './material-service.controller';
import { MaterialServiceService } from './material-service.service';

@Module({
  imports: [],
  controllers: [MaterialServiceController],
  providers: [MaterialServiceService],
})
export class MaterialServiceModule {}
