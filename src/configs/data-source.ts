import 'reflect-metadata';
import dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { UserEntity } from '../entities/userEntity';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [UserEntity],
  // entities: ["dist/entity/**/*.js"],
  // migrations: ['dist/migration/**/*.js'],
  // synchronize: false,
  synchronize: true,
  logging: false,
});
