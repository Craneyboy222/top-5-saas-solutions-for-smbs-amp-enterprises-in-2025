import prisma from '../lib/database';

export const createSaaSSolution = async (name: string, description: string, category: string, enterprise: boolean, smb: boolean) => {
  return await prisma.saaSSolution.create({
    data: {
      name,
      description,
      category,
      enterprise,
      smb
    }
  });
};

export const getAllSaaSSolutions = async () => {
  return await prisma.saaSSolution.findMany();
};

export const getSaaSSolutionById = async (id: number) => {
  return await prisma.saaSSolution.findUnique({
    where: {
      id
    }
  });
};