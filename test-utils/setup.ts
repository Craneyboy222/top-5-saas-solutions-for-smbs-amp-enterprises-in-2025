import { Pool } from 'pg';

beforeAll(async () => {
  // Initialize database connection
  await new Pool({ connectionString: process.env.TEST_DATABASE_URL }).connect();
});

afterAll(async () => {
  // Close database connection
  const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  await pool.end();
});