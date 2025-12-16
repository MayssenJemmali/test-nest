import { Test, TestingModule } from '@nestjs/testing';
import { UsineMayssenJemmaliController } from './usine-mayssen-jemmali.controller';

describe('UsineMayssenJemmaliController', () => {
  let controller: UsineMayssenJemmaliController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsineMayssenJemmaliController],
    }).compile();

    controller = module.get<UsineMayssenJemmaliController>(UsineMayssenJemmaliController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
