import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineMayssenJemmaliService } from './usine-mayssen-jemmali.service';
import { UsineMayssenJemmaliController } from './usine-mayssen-jemmali.controller';
import { UsineMayssenJemmali } from './usine-mayssen-jemmali.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([UsineMayssenJemmali])  // Utiliser l'entité directement sans repository personnalisé
  ],
  providers: [UsineMayssenJemmaliService],
  controllers: [UsineMayssenJemmaliController],
})
export class UsineMayssenJemmaliModule {}
