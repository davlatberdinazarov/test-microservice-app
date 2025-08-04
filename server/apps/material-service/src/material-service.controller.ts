import { Controller, Get } from '@nestjs/common';
import { MaterialServiceService } from './material-service.service';

@Controller()
export class MaterialServiceController {
  constructor(private readonly materialServiceService: MaterialServiceService) {}

  @Get()
  getHello(): string {
    return this.materialServiceService.getHello();
  }
}
