import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      return getCategories(req, res);
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getCategories(req: NextApiRequest, res: NextApiResponse) {
  try {
    const categories = await prisma.saaSSolutions.findMany({
      select: { category: true }
    });
    const uniqueCategories = Array.from(new Set(categories.map(c => c.category)));
    res.status(200).json(uniqueCategories);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}