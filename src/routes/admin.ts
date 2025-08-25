import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { addSaaS, updateSaaS, deleteSaaS, getFeedback } from '../controllers/adminController';

const router = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'An unexpected error occurred' });
};

// Request validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin authentication middleware
router.use(verifyAdminToken);

// Add a new SaaS solution
router.post('/saas',
  body('name').isString().notEmpty(),
  body('description').isString(),
  body('category').isString(),
  body('enterprise').isBoolean(),
  body('smb').isBoolean(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const saas = await addSaaS(req.body);
      res.status(201).json(saas);
    } catch (err) {
      next(err);
    }
  }
);

// Update an existing SaaS solution
router.put('/saas/:id',
  param('id').isInt(),
  body('name').optional().isString().notEmpty(),
  body('description').optional().isString(),
  body('category').optional().isString(),
  body('enterprise').optional().isBoolean(),
  body('smb').optional().isBoolean(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const saas = await updateSaaS(parseInt(req.params.id, 10), req.body);
      res.status(200).json(saas);
    } catch (err) {
      next(err);
    }
  }
);

// Delete a SaaS solution
router.delete('/saas/:id',
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deleteSaaS(parseInt(req.params.id, 10));
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
);

// Retrieve all user feedback
router.get('/feedback', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const feedback = await getFeedback();
    res.status(200).json(feedback);
  } catch (err) {
    next(err);
  }
});

// Attach error handler
router.use(errorHandler);

export default router;
