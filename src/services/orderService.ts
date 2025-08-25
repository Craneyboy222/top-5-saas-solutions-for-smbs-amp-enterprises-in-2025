import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult, body, param } from 'express-validator';
import { logger } from '../utils/logger';

// Database pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// OrderService class
class OrderService {
  // Validate JWT Token for authentication
  static authenticateToken(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.sendStatus(401);

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  }

  // Get all orders
  static async getOrders(req: Request, res: Response) {
    try {
      const result = await pool.query('SELECT * FROM Orders WHERE user_id = $1', [req.user.id]);
      res.status(200).json(result.rows);
    } catch (error) {
      logger.error('Error fetching orders: ', error);
      res.status(500).send('Internal Server Error');
    }
  }

  // Get order by ID
  static async getOrderById(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { id } = req.params;
      const result = await pool.query('SELECT * FROM Orders WHERE id = $1 AND user_id = $2', [id, req.user.id]);
      if (result.rows.length === 0) return res.status(404).send('Order not found');
      res.status(200).json(result.rows[0]);
    } catch (error) {
      logger.error('Error fetching order by ID: ', error);
      res.status(500).send('Internal Server Error');
    }
  }

  // Create new order
  static async createOrder(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { items, total } = req.body;
      const result = await pool.query(
        'INSERT INTO Orders (user_id, items, total, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *',
        [req.user.id, items, total]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      logger.error('Error creating order: ', error);
      res.status(500).send('Internal Server Error');
    }
  }

  // Update existing order
  static async updateOrder(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { id } = req.params;
      const { items, total } = req.body;
      const result = await pool.query(
        'UPDATE Orders SET items = $1, total = $2 WHERE id = $3 AND user_id = $4 RETURNING *',
        [items, total, id, req.user.id]
      );
      if (result.rows.length === 0) return res.status(404).send('Order not found');
      res.status(200).json(result.rows[0]);
    } catch (error) {
      logger.error('Error updating order: ', error);
      res.status(500).send('Internal Server Error');
    }
  }

  // Delete order
  static async deleteOrder(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { id } = req.params;
      const result = await pool.query('DELETE FROM Orders WHERE id = $1 AND user_id = $2 RETURNING *', [id, req.user.id]);
      if (result.rows.length === 0) return res.status(404).send('Order not found');
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting order: ', error);
      res.status(500).send('Internal Server Error');
    }
  }
}

// Validation rules
export const orderValidationRules = [
  body('items').isArray().withMessage('Items should be an array'),
  body('total').isFloat({ gt: 0 }).withMessage('Total should be a positive number'),
  param('id').optional().isInt().withMessage('ID should be an integer'),
];

export default OrderService;