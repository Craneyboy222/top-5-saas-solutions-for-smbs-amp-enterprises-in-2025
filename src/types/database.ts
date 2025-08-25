/* Database types */

/**
 * SaaS Solution interface
 */
export interface SaaSSolution {
  id: number;
  name: string;
  description: string;
  category: string;
  enterprise: boolean;
  smb: boolean;
  createdAt: Date;
}

/**
 * Review interface
 */
export interface Review {
  id: number;
  userId: number;
  saasId: number;
  rating: number;
  comment: string;
  createdAt: Date;
}

/**
 * Comparison interface
 */
export interface Comparison {
  id: number;
  userId: number;
  saasIds: number[];
}

/**
 * Feedback interface
 */
export interface Feedback {
  id: number;
  userId: number;
  feedback: string;
  createdAt: Date;
}
