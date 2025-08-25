import { query } from './database';
import fs from 'fs';
import path from 'path';

export const runMigrations = async () => {
  const migrationsDir = path.join(__dirname, '../migrations');
  const files = fs.readdirSync(migrationsDir);

  for (const file of files) {
    const filePath = path.join(migrationsDir, file);
    const migration = fs.readFileSync(filePath, 'utf-8');
    try {
      await query(migration);
      console.log(`Successfully ran migration: ${file}`);
    } catch (err) {
      console.error(`Failed to run migration: ${file}`, err);
      throw err;
    }
  }
};
