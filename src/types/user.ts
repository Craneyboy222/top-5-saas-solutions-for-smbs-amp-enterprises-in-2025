/* User types */

/**
 * User roles within the application
 */
export type UserRole = 'admin' | 'user';

/**
 * User information interface
 */
export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
}

/**
 * User registration data
 */
export interface UserRegistration {
  username: string;
  email: string;
  password: string;
}

/**
 * User login data
 */
export interface UserLogin {
  email: string;
  password: string;
}
