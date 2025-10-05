import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ciudad } from './entities/ciudad.entity';

@Injectable()
export class CiudadService {
  constructor(
    @InjectRepository(Ciudad)
    private readonly ciudadRepo: Repository<Ciudad>,
  ) {}

  findAll(): Promise<Ciudad[]> {
    return this.ciudadRepo.find();
  }

  async findOne(id: number): Promise<Ciudad> {
    const ciudad = await this.ciudadRepo.findOneBy({ id });
    if (!ciudad) {
      throw new NotFoundException(`Ciudad con id ${id} no encontrada`);
    }
    return ciudad;
  }

  create(data: Partial<Ciudad>): Promise<Ciudad> {
    const ciudad = this.ciudadRepo.create(data);
    return this.ciudadRepo.save(ciudad);
  }

  async update(id: number, data: Partial<Ciudad>): Promise<Ciudad> {
    await this.ciudadRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.ciudadRepo.delete(id);
  }
}
