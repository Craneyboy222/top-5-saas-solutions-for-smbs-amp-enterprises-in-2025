import { Request, Response } from 'express';

export const checkHealth = async (req: Request, res: Response): Promise<void> => {
  res.status(200).json({ status: 'Healthy' });
};