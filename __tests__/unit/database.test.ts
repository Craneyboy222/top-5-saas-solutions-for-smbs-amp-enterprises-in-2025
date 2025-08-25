import { Pool } from 'pg';
import { describe, it, expect } from '@jest/globals';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const createUser = async (username, passwordHash, email, role) => {
  const { rows } = await pool.query(
    'INSERT INTO Users (username, password_hash, email, role) VALUES ($1, $2, $3, $4) RETURNING *',
    [username, passwordHash, email, role]
  );
  return rows[0];
};

describe('Database Unit Tests', () => {
  afterAll(() => pool.end());

  it('should create a new user', async () => {
    const user = await createUser('testuser', 'hashedPassword', 'test@example.com', 'user');
    expect(user).toHaveProperty('id');
    expect(user.username).toBe('testuser');
  });

  // More unit tests for other database operations...
});