import 'reflect-metadata';
import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { createConnection } from 'typeorm';
import userRoutes from './routes/user';
import applicationRoutes from './routes/application';
import courseRoutes from './routes/course';
import config from './ormconfig';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const API_KEY = process.env.BACKEND_API_KEY; // Read API key from environment variable

// API Key Middleware
const authenticateApiKey = (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'];

  if (!API_KEY || !apiKey || apiKey !== API_KEY) {
    return res.status(401).json({ message: 'Unauthorized: Invalid API Key' });
  }
  next();
};

const app = express();
app.use(cors());
app.use(express.json());

// Apply API Key middleware to all API routes
app.use('/users', authenticateApiKey, userRoutes);
app.use('/applications', authenticateApiKey, applicationRoutes);
app.use('/courses', authenticateApiKey, courseRoutes);

app.get('/', (_req, res) => res.send('API is running'));

createConnection(config as any).then(() => {
  app.listen(3001, () => {
    console.log('Server started on port 3001');
  });
}).catch(error => console.log(error)); 