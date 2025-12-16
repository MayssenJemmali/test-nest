import { Injectable, NotFoundException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Appointment } from './appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
  ) {}

  // Créer et sauvegarder un rendez-vous (createdAt généré automatiquement)
  async create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {
    const appointment = this.appointmentsRepository.create(createAppointmentDto);
    return await this.appointmentsRepository.save(appointment);
  }

  // Retourner un rendez-vous à partir de son id
  async findOne(id: string): Promise<Appointment> {
    const appointment = await this.appointmentsRepository.findOneBy({ 
      _id: new ObjectId(id) 
    } as any);
    
    if (!appointment) {
      throw new NotFoundException(`Rendez-vous avec l'id ${id} non trouvé`);
    }
    
    return appointment;
  }

  // PARTIE 5: Récupérer tous les rendez-vous triés par date croissante (du plus proche au plus lointain)
  async findAllSorted(): Promise<Appointment[]> {
    return await this.appointmentsRepository.find({
      order: {
        date: 'ASC',
      },
    });
  }
}