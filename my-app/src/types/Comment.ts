import { User } from './User';

export interface Comment {
  id?: number;
  lecturer: User;
  content: string;
  createdAt: string; // Use string for date for simplicity
} 