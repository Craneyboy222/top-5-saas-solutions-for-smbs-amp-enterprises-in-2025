import { Pool } from 'pg';
import { SaaSSolution } from '../models/SaaSSolution';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<SaaSSolution> {
  constructor(pool: Pool) {
    super(pool, 'SaaSSolutions');
  }

  async findByCategory(category: string): Promise<SaaSSolution[]> {
    try {
      const res = await this.pool.query('SELECT * FROM SaaSSolutions WHERE category = $1', [category]);
      return res.rows;
    } catch (error) {
      console.error('Error finding SaaS solutions by category:', error);
      throw new Error('Database query failed');
    }
  }

  async findByEnterprise(enterprise: boolean): Promise<SaaSSolution[]> {
    try {
      const res = await this.pool.query('SELECT * FROM SaaSSolutions WHERE enterprise = $1', [enterprise]);
      return res.rows;
    } catch (error) {
      console.error('Error finding SaaS solutions for enterprise:', error);
      throw new Error('Database query failed');
    }
  }
}