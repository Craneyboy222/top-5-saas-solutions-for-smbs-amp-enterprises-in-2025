import prisma from '../lib/database';

export const createUser = async (username: string, passwordHash: string, email: string, role: string) => {
  return await prisma.user.create({
    data: {
      username,
      passwordHash,
      email,
      role
    }
  });
};

export const findUserByUsername = async (username: string) => {
  return await prisma.user.findUnique({
    where: {
      username
    }
  });
};