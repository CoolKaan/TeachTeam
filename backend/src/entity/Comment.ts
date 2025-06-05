import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { nullable: false })
  lecturer!: User;

  @Column({ nullable: false })
  content!: string;

  @Column({ type: 'timestamp', nullable: false })
  createdAt!: Date;
} 