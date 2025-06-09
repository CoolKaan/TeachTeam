import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Course } from './Course';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false })
  name!: string;

  @Column({ unique: true, nullable: false })
  email!: string;

  @Column({ nullable: false })
  password!: string;

  @Column({ type: 'enum', enum: ['lecture', 'tutor'], nullable: false })
  role!: 'lecture' | 'tutor';

  @ManyToMany(() => Course, course => course.lecturers)
  lecturerCourses?: Course[];
} 