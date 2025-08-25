import { Pool } from 'pg';
import { Review } from '../models/Review';
import { logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  async getReviewsBySaaSId(saasId: number): Promise<Review[]> {
    try {
      const res = await pool.query('SELECT * FROM Reviews WHERE saas_id = $1', [saasId]);
      return res.rows;
    } catch (error) {
      logger.error('Error retrieving reviews:', error);
      throw new Error('Error retrieving reviews');
    }
  }

  async addReview(userId: number, saasId: number, rating: number, comment: string): Promise<Review> {
    try {
      const res = await pool.query(
        'INSERT INTO Reviews (user_id, saas_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
        [userId, saasId, rating, comment]
      );
      return res.rows[0];
    } catch (error) {
      logger.error('Error adding review:', error);
      throw new Error('Error adding review');
    }
  }
}