/* TypeScript types */
export type UserRole = 'admin' | 'user';

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
}

export interface SaaSSolution {
  id: number;
  name: string;
  description: string;
  category: string;
  enterprise: boolean;
  smb: boolean;
  created_at: Date;
}

export interface Review {
  id: number;
  user_id: number;
  saas_id: number;
  rating: number;
  comment: string;
  created_at: Date;
}

export interface Comparison {
  id: number;
  user_id: number;
  saas_ids: number[];
}

export interface Feedback {
  id: number;
  user_id: number;
  feedback: string;
  created_at: Date;
}