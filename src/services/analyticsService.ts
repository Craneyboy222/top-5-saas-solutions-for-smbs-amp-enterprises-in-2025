import { Request, Response } from 'express';
import { Analytics } from '../models/Analytics';

// Analytics service for tracking user interactions
export const analyticsService = {
  trackEvent: async (event: string, data: any) => {
    try {
      await Analytics.create({ event, data });
      console.log(`Tracked event: ${event}`);
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  },
  getAnalytics: async (req: Request, res: Response) => {
    try {
      const analytics = await Analytics.findAll();
      res.json(analytics);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};