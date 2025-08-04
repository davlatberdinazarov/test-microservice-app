import { Injectable } from '@nestjs/common';

@Injectable()
export class MaterialServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
