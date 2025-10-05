import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ciudad } from './ciudades/entities/ciudad.entity';
import { Atleta } from './atletas/entities/atleta.entity';
import { CiudadModule } from './ciudades/ciudad.module';
import { AtletaModule } from './atletas/atleta.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Martino46512338',
      database: 'MaratonBD',
      entities: [Ciudad, Atleta],
      autoLoadEntities: true,
      synchronize: true,
    }),
    CiudadModule,
    AtletaModule,
  ],
})
export class AppModule {}
