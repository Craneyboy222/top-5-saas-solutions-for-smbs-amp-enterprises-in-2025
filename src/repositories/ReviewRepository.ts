import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'Reviews');
  }

  async findBySaaSId(saasId: number): Promise<Review[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Reviews WHERE saas_id = $1', [saasId]);
      return res.rows;
    } catch (error) {
      console.error('Error finding reviews by SaaS ID:', error);
      throw new Error('Database query failed');
    }
  }
}