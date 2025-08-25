/* Environment variables */
import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/saas_platform';
export const CLOUD_PROVIDER = process.env.CLOUD_PROVIDER || 'AWS';
export const LOG_LEVEL = process.env.LOG_LEVEL || 'info';