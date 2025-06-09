import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { User } from './User';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true, nullable: false })
  code!: string; // e.g., COSC1001

  @Column({ nullable: false })
  name!: string; // e.g., Full Stack Development

  // Many-to-Many relationship with User (Lecturers)
  @ManyToMany(() => User, user => user.lecturerCourses)
  @JoinTable({ name: 'user_course' })
  lecturers!: User[];
} 