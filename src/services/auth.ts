import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { getUserByUsername } from '../utils/database';

export const authenticateUser = async (username: string, password: string) => {
  const user = await getUserByUsername(username);
  if (user && bcrypt.compareSync(password, user.password_hash)) {
    return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
  }
  throw new Error('Invalid credentials');
};

export const getUserById = async (id: number) => {
  // Implementation to retrieve user from database
  return { id, username: 'example', role: 'user' };
};