import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Ciudad } from '../../ciudades/entities/ciudad.entity';

@Entity()
export class Atleta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  dni: number;

  @Column()
  nombre: string;

  @Column()
  tiempo: string;

  @Column()
  posicion: number;

  @ManyToOne(() => Ciudad, (ciudad) => ciudad.atletas, { eager: true })
  @JoinColumn({ name: 'ciudadId' })
  ciudad: Ciudad;

  @Column()
  ciudadId: number;
}
