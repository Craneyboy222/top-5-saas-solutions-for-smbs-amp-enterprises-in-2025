import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getAllSaaSSolutions, getSaaSSolutionById, addSaaSSolution, updateSaaSSolution, deleteSaaSSolution } from '../services/productService';
import { logger } from '../utils/logger';

export const listSaaS = async (req: Request, res: Response): Promise<void> => {
  try {
    const saasList = await getAllSaaSSolutions();
    res.status(200).json(saasList);
  } catch (error) {
    logger.error('Error retrieving SaaS solutions', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getSaaS = async (req: Request, res: Response): Promise<void> => {
  try {
    const saasId = parseInt(req.params.id, 10);
    const saas = await getSaaSSolutionById(saasId);
    if (!saas) {
      return res.status(404).json({ message: 'SaaS solution not found' });
    }
    res.status(200).json(saas);
  } catch (error) {
    logger.error('Error retrieving SaaS solution', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createSaaS = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const saasData = req.body;
    const newSaaS = await addSaaSSolution(saasData);
    res.status(201).json(newSaaS);
  } catch (error) {
    logger.error('Error creating SaaS solution', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateSaaS = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const saasId = parseInt(req.params.id, 10);
    const updatedData = req.body;
    const updatedSaaS = await updateSaaSSolution(saasId, updatedData);
    if (!updatedSaaS) {
      return res.status(404).json({ message: 'SaaS solution not found' });
    }
    res.status(200).json(updatedSaaS);
  } catch (error) {
    logger.error('Error updating SaaS solution', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteSaaS = async (req: Request, res: Response): Promise<void> => {
  try {
    const saasId = parseInt(req.params.id, 10);
    const result = await deleteSaaSSolution(saasId);
    if (!result) {
      return res.status(404).json({ message: 'SaaS solution not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting SaaS solution', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};