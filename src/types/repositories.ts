import { QueryResult } from './database';
import { User, SaaSSolution, Review, Comparison, Feedback } from './models';

export interface UserRepository {
  findById(id: number): Promise<QueryResult<User>>;
  findByUsername(username: string): Promise<QueryResult<User>>;
  createUser(user: Partial<User>): Promise<QueryResult<User>>;
}

export interface SaaSSolutionRepository {
  findAll(): Promise<QueryResult<SaaSSolution>>;
  findById(id: number): Promise<QueryResult<SaaSSolution>>;
  createSolution(solution: Partial<SaaSSolution>): Promise<QueryResult<SaaSSolution>>;
}

export interface ReviewRepository {
  findBySaasId(saasId: number): Promise<QueryResult<Review>>;
  createReview(review: Partial<Review>): Promise<QueryResult<Review>>;
}

export interface ComparisonRepository {
  findByUserId(userId: number): Promise<QueryResult<Comparison>>;
  createComparison(comparison: Partial<Comparison>): Promise<QueryResult<Comparison>>;
}

export interface FeedbackRepository {
  findByUserId(userId: number): Promise<QueryResult<Feedback>>;
  createFeedback(feedback: Partial<Feedback>): Promise<QueryResult<Feedback>>;
}
