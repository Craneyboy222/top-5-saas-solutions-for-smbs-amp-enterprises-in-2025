import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';

interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  role: 'user' | 'admin';
}

class UserService {
  private db: Pool;

  constructor(db: Pool) {
    this.db = db;
  }

  public async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { username, password, email, role } = req.body;

      if (!username || !password || !email || !role) {
        res.status(400).json({ message: 'All fields are required' });
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await this.db.query(
        'INSERT INTO Users (username, password_hash, email, role) VALUES ($1, $2, $3, $4) RETURNING id',
        [username, hashedPassword, email, role]
      );

      res.status(201).json({ userId: result.rows[0].id });
    } catch (error) {
      console.error('Error registering user:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        res.status(400).json({ message: 'Username and password are required' });
        return;
      }

      const result = await this.db.query('SELECT * FROM Users WHERE username = $1', [username]);

      if (result.rows.length === 0) {
        res.status(401).json({ message: 'Invalid username or password' });
        return;
      }

      const user: User = result.rows[0];

      const isPasswordValid = await bcrypt.compare(password, user.password_hash);

      if (!isPasswordValid) {
        res.status(401).json({ message: 'Invalid username or password' });
        return;
      }

      const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET as string, {
        expiresIn: '1h'
      });

      res.status(200).json({ token });
    } catch (error) {
      console.error('Error logging in user:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    // For JWT, logout can be handled client-side by deleting the token
    res.status(200).json({ message: 'Logout successful' });
  }
}

export default UserService;