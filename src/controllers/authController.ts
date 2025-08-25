import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { registerUser, loginUser, logoutUser } from '../services/authService';
import { logger } from '../utils/logger';

export const register = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { username, password, email } = req.body;
    const user = await registerUser({ username, password, email });
    res.status(201).json(user);
  } catch (error) {
    logger.error('Error registering user', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { username, password } = req.body;
    const token = await loginUser({ username, password });
    res.status(200).json({ token });
  } catch (error) {
    logger.error('Error logging in', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    await logoutUser(req.user.token);
    res.status(204).send();
  } catch (error) {
    logger.error('Error logging out', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};