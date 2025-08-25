import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateUser, authorizeAdmin } from '../middleware/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../models/Order';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for validating order requests
const validateOrder = [
  check('userId').isInt().withMessage('User ID must be an integer'),
  check('saasId').isInt().withMessage('SaaS ID must be an integer'),
  check('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
];

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// GET /api/orders/:id - Retrieve a specific order
router.get('/:id', authenticateUser, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const order = await getOrder(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
});

// POST /api/orders - Create a new order
router.post('/', authenticateUser, validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { userId, saasId, quantity } = req.body;
    const order = await createOrder({ userId, saasId, quantity });
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

// PUT /api/orders/:id - Update an existing order
router.put('/:id', authenticateUser, validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const orderId = parseInt(req.params.id, 10);
    const { userId, saasId, quantity } = req.body;
    const updatedOrder = await updateOrder(orderId, { userId, saasId, quantity });
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/orders/:id - Delete an order (Admin only)
router.delete('/:id', authenticateUser, authorizeAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const result = await deleteOrder(orderId);
    if (!result) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

// Apply error handling middleware
router.use(errorHandler);

export default router;
