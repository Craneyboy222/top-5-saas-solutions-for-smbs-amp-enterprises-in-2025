import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';

// Initialize connection pool for PostgreSQL
const pool = new Pool();

// Product management service
export class ProductService {
  async getAllSaaSSolutions(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await pool.query('SELECT * FROM SaaSSolutions');
      res.json(result.rows);
    } catch (error) {
      console.error('Error fetching SaaS solutions:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getSaaSSolutionById(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;
    try {
      const result = await pool.query('SELECT * FROM SaaSSolutions WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'SaaS solution not found' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      console.error('Error fetching SaaS solution by ID:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async addSaaSSolution(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, category, enterprise, smb } = req.body;
    try {
      const decoded = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET);
      if (decoded.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }

      const result = await pool.query(
        'INSERT INTO SaaSSolutions (name, description, category, enterprise, smb) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [name, description, category, enterprise, smb]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error('Error adding SaaS solution:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateSaaSSolution(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;
    const { name, description, category, enterprise, smb } = req.body;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const decoded = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET);
      if (decoded.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }

      const result = await pool.query(
        'UPDATE SaaSSolutions SET name = $1, description = $2, category = $3, enterprise = $4, smb = $5 WHERE id = $6 RETURNING *',
        [name, description, category, enterprise, smb, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'SaaS solution not found' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      console.error('Error updating SaaS solution:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async deleteSaaSSolution(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;
    try {
      const decoded = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET);
      if (decoded.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }

      const result = await pool.query('DELETE FROM SaaSSolutions WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'SaaS solution not found' });
      }
      res.json({ message: 'SaaS solution deleted successfully' });
    } catch (error) {
      console.error('Error deleting SaaS solution:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new ProductService();
