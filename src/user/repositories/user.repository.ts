import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Roles } from '../enums/roles.enum';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ enum: Roles, default: Roles.USER})
  role: Roles

  @Column({ default: false })
  isBanned: boolean
}
