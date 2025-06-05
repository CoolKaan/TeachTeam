import { ConnectionOptions } from 'typeorm';
import { User } from './entity/User';
import { Application } from './entity/Application';
import { Comment } from './entity/Comment';

const config: ConnectionOptions = {
  type: 'mysql',
  host: '209.38.26.237',
  port: 3306,
  username: 'S4095141',
  password: 'ilovesql',
  database: 'S4095141',
  synchronize: true,
  logging: false,
  entities: [User, Application, Comment],
};

export default config; 