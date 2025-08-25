import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<any> {
  constructor(pool: Pool) {
    super(pool, 'AuditLogs');
  }

  async logAction(action: string, userId: number): Promise<void> {
    try {
      await this.pool.query('INSERT INTO AuditLogs (action, user_id, timestamp) VALUES ($1, $2, CURRENT_TIMESTAMP)', [action, userId]);
    } catch (error) {
      console.error('Error logging action:', error);
      throw new Error('Database query failed');
    }
  }
}