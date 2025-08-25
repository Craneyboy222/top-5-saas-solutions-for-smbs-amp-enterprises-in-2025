import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.SECRET_KEY || 'default_secret_key';

export const generateJWT = (payload: object, expiresIn: string = '1h') => {
  return jwt.sign(payload, SECRET_KEY, { expiresIn });
};

export const verifyJWT = (token: string) => {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    throw new Error('Invalid token');
  }
};