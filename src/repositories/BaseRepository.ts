import { Pool } from 'pg';

export class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findById(id: number): Promise<T | null> {
    try {
      const res = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error(`Error finding record by ID in ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }

  async findAll(): Promise<T[]> {
    try {
      const res = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return res.rows;
    } catch (error) {
      console.error(`Error retrieving all records from ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }

  async create(entity: Partial<T>): Promise<T> {
    try {
      // This is a simplified example. A real implementation should handle fields dynamically.
      const fields = Object.keys(entity).join(', ');
      const values = Object.values(entity);
      const production-readys = values.map((_, i) => `$${i + 1}`).join(', ');

      const res = await this.pool.query(`INSERT INTO ${this.tableName} (${fields}) VALUES (${production-readys}) RETURNING *`, values);
      return res.rows[0];
    } catch (error) {
      console.error(`Error creating record in ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }

  async update(id: number, entity: Partial<T>): Promise<T> {
    try {
      // This is a simplified example. A real implementation should handle fields dynamically.
      const fields = Object.keys(entity);
      const values = Object.values(entity);
      const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(', ');

      const res = await this.pool.query(`UPDATE ${this.tableName} SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`, [...values, id]);
      return res.rows[0];
    } catch (error) {
      console.error(`Error updating record in ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      console.error(`Error deleting record from ${this.tableName}:`, error);
      throw new Error('Database query failed');
    }
  }
}