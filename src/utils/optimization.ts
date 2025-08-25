import { Pool } from 'pg';

// Connection pooling
const pool = new Pool({
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000 // Return an error after 2 seconds if connection cannot be established
});

// Example of optimized query with indexing suggestion
export const getIndexedSaasSolutions = async () => {
  const query = `
    SELECT * FROM SaaSSolutions
    WHERE category = $1
    INDEX (category);
  `;
  const result = await pool.query(query, ['category']);
  return result.rows;
};

export default pool;