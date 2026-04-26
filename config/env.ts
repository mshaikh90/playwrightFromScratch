import dotenv from 'dotenv';

dotenv.config();

export const env = {
  baseUrl: process.env.BASE_URL ?? '',
  username: process.env.USERNAME ?? '',
  password: process.env.PASSWORD ?? '',
};

if (!env.baseUrl) {
  throw new Error('BASE_URL is missing from .env');
}