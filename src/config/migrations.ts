/* Migration configuration */
import { Client } from 'pg';
import path from 'path';
import { migrate } from 'postgres-migrations';

const client = new Client({ connectionString: process.env.DATABASE_URL });

export const runMigrations = async () => {
  await client.connect();
  await migrate({ client }, path.resolve(__dirname, '../../migrations'));
  await client.end();
};