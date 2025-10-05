import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { CiudadService } from './ciudad.service';
import { Ciudad } from './entities/ciudad.entity';

@Controller('ciudades')
export class CiudadController {
  constructor(private readonly ciudadService: CiudadService) {}

  @Get()
  findAll(): Promise<Ciudad[]> {
    return this.ciudadService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Ciudad> {
    return this.ciudadService.findOne(+id);
  }

  @Post()
  create(@Body() body: Partial<Ciudad>) {
    return this.ciudadService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Partial<Ciudad>) {
    return this.ciudadService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ciudadService.remove(+id);
  }
}
