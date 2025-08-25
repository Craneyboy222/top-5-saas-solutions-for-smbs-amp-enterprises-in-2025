/* Validation rules */
import { body, param } from 'express-validator';

export const registerValidation = [
  body('username').isLength({ min: 5 }).withMessage('Username must be at least 5 characters long'),
  body('email').isEmail().withMessage('Must be a valid email'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
];

export const saasIdValidation = [
  param('id').isInt().withMessage('SaaS ID must be an integer'),
];