import { Test, TestingModule } from '@nestjs/testing';
import { AssignServiceController } from './assign-service.controller';
import { AssignServiceService } from './assign-service.service';

describe('AssignServiceController', () => {
  let assignServiceController: AssignServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AssignServiceController],
      providers: [AssignServiceService],
    }).compile();

    assignServiceController = app.get<AssignServiceController>(AssignServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(assignServiceController.getHello()).toBe('Hello World!');
    });
  });
});
