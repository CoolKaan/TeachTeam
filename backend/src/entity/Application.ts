import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Application {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { nullable: false })
  user!: User;

  @Column({ nullable: false })
  qualifications!: string;

  @Column({ nullable: false })
  expertise!: string;

  @Column({ type: 'timestamp', nullable: false })
  submittedAt!: Date;

  @Column({ type: 'int', nullable: true })
  rank?: number;

  @Column({ type: 'text', nullable: true })
  lecturerComment?: string;

  @Column({ nullable: false })
  courseCode!: string;

  @Column({ type: 'enum', enum: ['Tutor', 'Lab Assistant'], nullable: false })
  role!: 'Tutor' | 'Lab Assistant';

  @Column({ type: 'enum', enum: ['Full-Time', 'Part-Time'], nullable: false })
  availability!: 'Full-Time' | 'Part-Time';

  @Column({ type: 'json', nullable: true })
  skills?: string[];

  @Column({ type: 'json', nullable: true })
  previousRoles?: string[];

  @Column({ nullable: false })
  academicCredentials!: string;
} 