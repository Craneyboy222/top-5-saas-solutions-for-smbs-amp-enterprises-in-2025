import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User'; // Assume User is a Sequelize model
import { isAdmin, authenticateToken } from '../middleware/auth';

const router = express.Router();

// Helper function to handle errors
const handleErrors = (err: any, res: Response) => {
  console.error(err);
  return res.status(500).json({ error: 'Internal Server Error' });
};

// Register a new user
router.post(
  '/register',
  [
    body('username').isString().isLength({ min: 3 }),
    body('password').isString().isLength({ min: 6 }),
    body('email').isEmail(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, email } = req.body;

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ username, password_hash: hashedPassword, email, role: 'user' });
      res.status(201).json({ id: user.id, username: user.username, email: user.email });
    } catch (err) {
      handleErrors(err, res);
    }
  }
);

// Login a user
router.post(
  '/login',
  [
    body('username').isString(),
    body('password').isString(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    try {
      const user = await User.findOne({ where: { username } });
      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      handleErrors(err, res);
    }
  }
);

// Logout a user
router.post('/logout', authenticateToken, (req: Request, res: Response) => {
  // Invalidate the token (client-side removal recommended)
  res.status(200).json({ message: 'Logged out successfully' });
});

// Get user profile
router.get('/profile', authenticateToken, async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ id: user.id, username: user.username, email: user.email, role: user.role });
  } catch (err) {
    handleErrors(err, res);
  }
});

// Update user profile
router.put(
  '/profile',
  authenticateToken,
  [
    body('email').optional().isEmail(),
    body('password').optional().isString().isLength({ min: 6 }),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const user = await User.findByPk(req.user.userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (email) user.email = email;
      if (password) user.password_hash = await bcrypt.hash(password, 10);
      await user.save();

      res.json({ message: 'Profile updated successfully' });
    } catch (err) {
      handleErrors(err, res);
    }
  }
);

// Admin route to get all users
router.get('/all', authenticateToken, isAdmin, async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    handleErrors(err, res);
  }
});

export default router;
