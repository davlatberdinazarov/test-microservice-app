import { Controller, Get } from '@nestjs/common';
import { AssignServiceService } from './assign-service.service';

@Controller()
export class AssignServiceController {
  constructor(private readonly assignServiceService: AssignServiceService) {}

  @Get()
  getHello(): string {
    return this.assignServiceService.getHello();
  }
}
