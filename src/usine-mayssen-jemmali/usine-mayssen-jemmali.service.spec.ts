import { Test, TestingModule } from '@nestjs/testing';
import { UsineMayssenJemmaliService } from './usine-mayssen-jemmali.service';

describe('UsineMayssenJemmaliService', () => {
  let service: UsineMayssenJemmaliService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineMayssenJemmaliService],
    }).compile();

    service = module.get<UsineMayssenJemmaliService>(UsineMayssenJemmaliService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
