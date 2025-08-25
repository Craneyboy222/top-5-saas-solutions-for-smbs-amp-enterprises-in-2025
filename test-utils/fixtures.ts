import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });

export const createTestUser = async () => {
  const { rows } = await pool.query(
    'INSERT INTO Users (username, password_hash, email, role) VALUES ($1, $2, $3, $4) RETURNING *',
    ['testuser', 'hashedPassword', 'test@example.com', 'user']
  );
  return rows[0];
};

export const clearDatabase = async () => {
  await pool.query('DELETE FROM Users');
  await pool.query('DELETE FROM SaaSSolutions');
  await pool.query('DELETE FROM Reviews');
  await pool.query('DELETE FROM Comparisons');
  await pool.query('DELETE FROM Feedback');
};