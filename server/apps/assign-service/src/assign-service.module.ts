import { Module } from '@nestjs/common';
import { AssignServiceController } from './assign-service.controller';
import { AssignServiceService } from './assign-service.service';

@Module({
  imports: [],
  controllers: [AssignServiceController],
  providers: [AssignServiceService],
})
export class AssignServiceModule {}
