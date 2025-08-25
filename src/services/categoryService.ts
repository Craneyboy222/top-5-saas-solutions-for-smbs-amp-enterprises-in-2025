import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  async getCategories(): Promise<string[]> {
    try {
      const res = await pool.query('SELECT DISTINCT category FROM SaaSSolutions');
      return res.rows.map(row => row.category);
    } catch (error) {
      logger.error('Error retrieving categories:', error);
      throw new Error('Error retrieving categories');
    }
  }
}