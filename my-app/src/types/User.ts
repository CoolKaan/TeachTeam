export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string; // Password might not be returned by GET requests
  role: 'lecture' | 'tutor';
} 