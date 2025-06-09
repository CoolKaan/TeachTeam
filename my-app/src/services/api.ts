import axios from 'axios';
import { User } from '../types/User';
import { Application } from '../types/Application';
import { Course } from '../types/Course';

const API_KEY = process.env.NEXT_PUBLIC_API_KEY; // Read from environment variable

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001',
});

// Add a request interceptor to include the API key
API.interceptors.request.use(
  (config) => {
    if (config.headers) {
      config.headers['x-api-key'] = API_KEY;
    } else {
      config.headers = { 'x-api-key': API_KEY };
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// User API
export const getAllUsers = async (): Promise<User[]> => {
  const response = await API.get('/users');
  return response.data as User[];
};

export const getUserById = async (id: number): Promise<User> => {
  const response = await API.get(`/users/${id}`);
  return response.data as User;
};

export const createUser = async (userData: Omit<User, 'id'>): Promise<User> => {
  const response = await API.post('/users', userData);
  return response.data as User;
};

export const loginUser = async (email: string, password: string): Promise<User> => {
  const response = await API.post('/users/login', { email, password });
  return response.data as User;
};

export const updateUser = async (id: number, userData: Partial<User>): Promise<User> => {
  const response = await API.put(`/users/${id}`, userData);
  return response.data as User;
};

export const deleteUser = async (id: number): Promise<void> => {
  await API.delete(`/users/${id}`);
};

// Application API
export const getAllApplications = async (
  params?: {
    lecturerId?: number;
    candidateName?: string;
    sessionType?: 'Tutor' | 'Lab Assistant';
    availability?: 'Full-Time' | 'Part-Time';
    skill?: string;
    sortBy?: 'courseName' | 'availability' | 'candidateName';
    sortOrder?: 'ASC' | 'DESC';
  }
): Promise<Application[]> => {
  const response = await API.get('/applications', { params });
  return response.data as Application[];
};

export const getApplicationById = async (id: number): Promise<Application> => {
  const response = await API.get(`/applications/${id}`);
  return response.data as Application;
};

export const createApplication = async (applicationData: Omit<Application, 'id' | 'user'> & { userId: number }): Promise<Application> => {
  const response = await API.post('/applications', applicationData);
  return response.data as Application;
};

export const updateApplication = async (id: number, applicationData: Partial<Omit<Application, 'user' | 'lecturerCourses'> & { userId?: number }>): Promise<Application> => {
  const response = await API.put(`/applications/${id}`, applicationData);
  return response.data as Application;
};

export const deleteApplication = async (id: number): Promise<void> => {
  await API.delete(`/applications/${id}`);
};

// Course API
export const createCourse = async (courseData: Omit<Course, 'id'>): Promise<Course> => {
  const response = await API.post('/courses', courseData);
  return response.data as Course;
};

export const getAllCourses = async (): Promise<Course[]> => {
  const response = await API.get('/courses');
  return response.data as Course[];
};

export const assignCourseToLecturer = async (courseId: number, userId: number): Promise<void> => {
  await API.post(`/courses/${courseId}/assign/${userId}`);
};

export const getAssignedCoursesByLecturer = async (userId: number): Promise<Course[]> => {
  const response = await API.get(`/courses/by-lecturer/${userId}`);
  return response.data as Course[];
}; 
