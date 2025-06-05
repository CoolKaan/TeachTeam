import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { createConnection } from 'typeorm';
import userRoutes from './routes/user';
import applicationRoutes from './routes/application';
import commentRoutes from './routes/comment';
import config from './ormconfig';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => res.send('API is running'));
app.use('/users', userRoutes);
app.use('/applications', applicationRoutes);
app.use('/comments', commentRoutes);

createConnection(config as any).then(() => {
  app.listen(3001, () => {
    console.log('Server started on port 3001');
  });
}).catch(error => console.log(error)); 