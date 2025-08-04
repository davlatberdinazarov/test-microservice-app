import { Injectable } from '@nestjs/common';

@Injectable()
export class AssignServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
