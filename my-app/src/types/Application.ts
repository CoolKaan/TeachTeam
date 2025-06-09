import { User } from './User';

export interface Application {
  id?: number;
  user: User;
  qualifications: string;
  expertise: string;
  submittedAt: string; // Use string for date for simplicity, can use Date object if needed
  rank?: number;
  lecturerComment?: string;
  courseCode: string;
  role: 'Tutor' | 'Lab Assistant';
  availability: 'Full-Time' | 'Part-Time';
  skills?: string[];
  previousRoles?: string[];
  academicCredentials: string;
  semester: string;
  year: number;
  status: string;
} 