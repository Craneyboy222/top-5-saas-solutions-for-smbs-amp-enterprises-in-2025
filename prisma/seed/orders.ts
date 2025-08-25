/* Order seed data */

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function seedReviews() {
  const reviews = [
    { user_id: 1, saas_id: 1, rating: 5, comment: 'Excellent product!' },
    { user_id: 2, saas_id: 2, rating: 4, comment: 'Very good, but can improve.' },
    { user_id: 1, saas_id: 3, rating: 3, comment: 'Average experience.' }
  ];

  for (const review of reviews) {
    await prisma.reviews.create({ data: review });
  }
}