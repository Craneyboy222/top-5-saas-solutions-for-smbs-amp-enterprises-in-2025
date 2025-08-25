import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getUserComparisons, getUserFeedback, getUserRecommendations } from '../services/userService';
import { logger } from '../utils/logger';

export const getComparisons = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const comparisons = await getUserComparisons(userId);
    res.status(200).json(comparisons);
  } catch (error) {
    logger.error('Error retrieving user comparisons', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getFeedback = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const feedback = await getUserFeedback(userId);
    res.status(200).json(feedback);
  } catch (error) {
    logger.error('Error retrieving user feedback', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getRecommendations = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const recommendations = await getUserRecommendations(userId);
    res.status(200).json(recommendations);
  } catch (error) {
    logger.error('Error retrieving user recommendations', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};