import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getReviewsBySaaSId, addReview } from '../services/reviewService';
import { logger } from '../utils/logger';

export const getReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const saasId = parseInt(req.params.saasId, 10);
    const reviews = await getReviewsBySaaSId(saasId);
    res.status(200).json(reviews);
  } catch (error) {
    logger.error('Error retrieving reviews', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createReview = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const reviewData = req.body;
    const newReview = await addReview(reviewData);
    res.status(201).json(newReview);
  } catch (error) {
    logger.error('Error creating review', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};