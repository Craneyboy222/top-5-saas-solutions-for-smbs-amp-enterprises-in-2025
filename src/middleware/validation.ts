import { Request, Response, NextFunction } from 'express';

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  // Basic validation logic
  // Example: if (!req.body.username) return res.status(400).json({ error: 'Username is required' });
  next();
};