import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<any> {
  constructor(pool: Pool) {
    super(pool, 'Categories');
  }

  async getAllCategories(): Promise<any[]> {
    try {
      const res = await this.pool.query('SELECT DISTINCT category FROM SaaSSolutions');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving categories:', error);
      throw new Error('Database query failed');
    }
  }
}