import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';

import { AtletaService } from './atleta.service';
import { Atleta } from './entities/atleta.entity';

@Controller('atletas')
export class AtletaController {
  constructor(private readonly atletaService: AtletaService) {}

  @Get()
  findAll(): Promise<Atleta[]> {
    return this.atletaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Atleta> {
    return this.atletaService.findOne(+id);
  }

  @Post()
  create(@Body() body: Partial<Atleta>) {
    return this.atletaService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Partial<Atleta>) {
    return this.atletaService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.atletaService.remove(+id);
  }
}
