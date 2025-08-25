/* User seed data */

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function seedUsers() {
  const users = [
    { username: 'admin', password_hash: 'hashedpassword1', email: 'admin@example.com', role: 'admin' },
    { username: 'user1', password_hash: 'hashedpassword2', email: 'user1@example.com', role: 'user' },
    { username: 'user2', password_hash: 'hashedpassword3', email: 'user2@example.com', role: 'user' }
  ];

  for (const user of users) {
    await prisma.users.create({ data: user });
  }
}