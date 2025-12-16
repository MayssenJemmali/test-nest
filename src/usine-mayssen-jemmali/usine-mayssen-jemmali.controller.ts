import { Controller, Get, Post, Body, Param, Put, Delete, NotFoundException, UseInterceptors } from '@nestjs/common';
import { UsineEmnaMessaoudiService as UsineMayssenJemmaliService } from './usine-mayssen-jemmali.service';
import { UsineEmnaMessaoudi as UsineMayssenJemmali } from './usine-mayssen-jemmali.entity';
import { ObjectId } from 'mongodb';
import { CreateUsineDto } from './dto/create-usine.dto';
import { UpdateUsineDto } from './dto/update-usine.dto';
import { UsineStatusNomPrenomInterceptor } from './usine-mayssen-jemmali.interceptor';

@Controller('usine-mayssen-jemmali')

export class UsineMayssenJemmaliController {
  constructor(private readonly usineService: UsineMayssenJemmaliService) {}

  // Créer une nouvelle usine
  @Post()
  async create(@Body() createUsineDto: CreateUsineDto): Promise<UsineMayssenJemmali> {
    return this.usineService.create(createUsineDto);
  }

  // Récupérer toutes les usines
  @Get()
  async findAll(): Promise<UsineMayssenJemmali[]> {
    return this.usineService.findAll();
  }

  @Get(':id')
    async findOne(@Param('id') id: string): Promise<UsineMayssenJemmali> {
      return await this.usineService.findOne(id);
    }
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUsineDto: UpdateUsineDto,
  ): Promise<UsineMayssenJemmali> {
    return this.usineService.update(id, updateUsineDto);
  }

  // Supprimer une usine
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.usineService.remove(id);
  }
   

}
