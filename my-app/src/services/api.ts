import axios from 'axios';
import { User } from '../types/User';
import { Application } from '../types/Application';
import { Comment } from '../types/Comment';

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001',
});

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

export const updateUser = async (id: number, userData: Partial<User>): Promise<User> => {
  const response = await API.put(`/users/${id}`, userData);
  return response.data as User;
};

export const deleteUser = async (id: number): Promise<void> => {
  await API.delete(`/users/${id}`);
};

// Application API
export const getAllApplications = async (): Promise<Application[]> => {
  const response = await API.get('/applications');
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

export const updateApplication = async (id: number, applicationData: Partial<Omit<Application, 'user'> & { userId?: number }>): Promise<Application> => {
  const response = await API.put(`/applications/${id}`, applicationData);
  return response.data as Application;
};

export const deleteApplication = async (id: number): Promise<void> => {
  await API.delete(`/applications/${id}`);
};

// Comment API
export const getAllComments = async (): Promise<Comment[]> => {
  const response = await API.get('/comments');
  return response.data as Comment[];
};

export const getCommentById = async (id: number): Promise<Comment> => {
  const response = await API.get(`/comments/${id}`);
  return response.data as Comment;
};

export const createComment = async (commentData: Omit<Comment, 'id' | 'lecturer'> & { lecturerId: number }): Promise<Comment> => {
  const response = await API.post('/comments', commentData);
  return response.data as Comment;
};

export const updateComment = async (id: number, commentData: Partial<Omit<Comment, 'lecturer'> & { lecturerId?: number }>): Promise<Comment> => {
  const response = await API.put(`/comments/${id}`, commentData);
  return response.data as Comment;
};

export const deleteComment = async (id: number): Promise<void> => {
  await API.delete(`/comments/${id}`);
}; 

// Login API
export const loginUser = async (email: string, password: string): Promise<User> => {
  const response = await API.post('/auth/login', { email, password });
  return response.data as User;
};