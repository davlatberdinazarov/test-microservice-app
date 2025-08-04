import { Test, TestingModule } from '@nestjs/testing';
import { MaterialServiceController } from './material-service.controller';
import { MaterialServiceService } from './material-service.service';

describe('MaterialServiceController', () => {
  let materialServiceController: MaterialServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MaterialServiceController],
      providers: [MaterialServiceService],
    }).compile();

    materialServiceController = app.get<MaterialServiceController>(MaterialServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(materialServiceController.getHello()).toBe('Hello World!');
    });
  });
});
