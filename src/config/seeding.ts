/* Seeding configuration */
import pool from './database';

export const seedDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Insert seed data here
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
};