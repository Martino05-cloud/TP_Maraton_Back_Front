import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Atleta } from './entities/atleta.entity';

@Injectable()
export class AtletaService {
  constructor(
    @InjectRepository(Atleta)
    private atletaRepo: Repository<Atleta>,
  ) {}

  findAll(): Promise<Atleta[]> {
    return this.atletaRepo.find();
  }

  async findOne(id: number): Promise<Atleta> {
    const atleta = await this.atletaRepo.findOne({ where: { id } });
    if (!atleta) {
      throw new NotFoundException(`Atleta con id ${id} no encontrado`);
    }
    return atleta;
  }

  async create(data: Partial<Atleta>): Promise<Atleta> {
    const exists = await this.atletaRepo.findOne({ where: { dni: data.dni } });
    if (exists) throw new BadRequestException('El DNI ya existe');

    const atleta = this.atletaRepo.create(data);
    return this.atletaRepo.save(atleta);
  }

  async update(id: number, data: Partial<Atleta>): Promise<Atleta> {
    await this.atletaRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.atletaRepo.delete(id);
  }
}
