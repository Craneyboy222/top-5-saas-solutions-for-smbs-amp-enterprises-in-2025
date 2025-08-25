import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { Request, Response } from 'express';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const router = express.Router();

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Register
router.post('/register', [
  body('username').isString().notEmpty(),
  body('password').isString().isLength({ min: 8 }),
  body('email').isEmail()
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password, email } = req.body;

  try {
    const client = await pool.connect();

    // Check if user already exists
    const userCheck = await client.query('SELECT * FROM Users WHERE username = $1 OR email = $2', [username, email]);
    if (userCheck.rows.length > 0) {
      client.release();
      return res.status(409).json({ message: 'User already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Insert user
    await client.query('INSERT INTO Users (username, password_hash, email, role) VALUES ($1, $2, $3, $4)', [username, passwordHash, email, 'user']);

    client.release();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Login
router.post('/login', [
  body('username').isString().notEmpty(),
  body('password').isString().notEmpty()
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  try {
    const client = await pool.connect();

    // Find user
    const userResult = await client.query('SELECT * FROM Users WHERE username = $1', [username]);
    const user = userResult.rows[0];

    if (!user) {
      client.release();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      client.release();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });

    client.release();
    res.status(200).json({ token });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Logout (example route as JWT is stored client-side)
router.post('/logout', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Logged out successfully' });
});

export default router;
