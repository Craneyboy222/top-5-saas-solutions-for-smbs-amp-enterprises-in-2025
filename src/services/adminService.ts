import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { SaaSSolution } from '../models/SaaSSolution';
import { Review } from '../models/Review';
import { Feedback } from '../models/Feedback';

// Middleware for checking admin role
export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ error: 'Access denied' });
};

// Admin service functions
export const adminService = {
  manageSaaS: async (req: Request, res: Response) => {
    try {
      const saas = await SaaSSolution.findAll();
      res.json(saas);
    } catch (error) {
      console.error('Error fetching SaaS solutions:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  manageUsers: async (req: Request, res: Response) => {
    try {
      const users = await User.findAll();
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  manageFeedback: async (req: Request, res: Response) => {
    try {
      const feedback = await Feedback.findAll();
      res.json(feedback);
    } catch (error) {
      console.error('Error fetching feedback:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};