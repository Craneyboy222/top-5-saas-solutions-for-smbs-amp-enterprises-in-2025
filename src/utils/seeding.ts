import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query('INSERT INTO Users (username, password_hash, email, role) VALUES ($1, $2, $3, $4)', ['admin', 'hashed_password', 'admin@example.com', 'admin']);
    console.log('Database seeding completed successfully.');
  } catch (err) {
    console.error('Error seeding database', err);
    throw err;
  }
};
