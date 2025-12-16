import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentsModule } from './appointments/appointments.module';
import { Appointment } from './appointments/appointment.entity';
import { UsineMayssenJemmali } from './usine-mayssen-jemmali/usine-mayssen-jemmali.entity';
import { UsineMayssenJemmaliModule } from './usine-mayssen-jemmali/usine-mayssen-jemmali.module';


@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,  // Default MongoDB port
      database: 'AppointmentTest',
      entities: [Appointment,UsineMayssenJemmali],
      synchronize: true, // Automatically syncs the schema with the database
    }),
    TypeOrmModule.forFeature([Appointment, UsineMayssenJemmali]),
    AppointmentsModule,
    UsineMayssenJemmaliModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
