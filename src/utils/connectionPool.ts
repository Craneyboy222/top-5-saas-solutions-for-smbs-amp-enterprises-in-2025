import { Pool } from 'pg';

const pool = new Pool({
  max: 10,
  connectionString: process.env.DATABASE_URL
});

export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};