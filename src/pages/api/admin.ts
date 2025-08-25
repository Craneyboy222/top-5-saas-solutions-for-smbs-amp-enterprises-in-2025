import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { verifyToken } from '../../utils/auth';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const token = req.headers.authorization;
  if (!token || !verifyToken(token).role.includes('admin')) {
    return res.status(403).json({ error: 'Admin privileges required' });
  }

  switch (method) {
    case 'GET':
      return getAdminData(req, res);
    case 'POST':
      return createAdminData(req, res);
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getAdminData(req: NextApiRequest, res: NextApiResponse) {
  // Fetch relevant admin data such as user feedback, SaaS solutions etc.
  try {
    const feedback = await prisma.feedback.findMany();
    const solutions = await prisma.saaSSolutions.findMany();
    res.status(200).json({ feedback, solutions });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}

async function createAdminData(req: NextApiRequest, res: NextApiResponse) {
  // Create new admin data entries
  try {
    // Example of creating a new entry
    res.status(201).json({ message: 'Admin data created - functionality not implemented yet' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}