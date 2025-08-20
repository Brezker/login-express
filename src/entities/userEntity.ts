import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id!: number;
//   id: number = 0;

  @Column()
  email!: string;
// username: string = "";

  @Column()
  password!: string;

  @Column("text", { array: true })
  role!: string[];
//   role?: string[]; para roles posiblemente vacios

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;
}