import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { verifyToken } from '../../utils/auth';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      return getSaaSSolutions(req, res);
    case 'POST':
      return addSaaSSolution(req, res);
    case 'PUT':
      return updateSaaSSolution(req, res);
    case 'DELETE':
      return deleteSaaSSolution(req, res);
    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getSaaSSolutions(req: NextApiRequest, res: NextApiResponse) {
  try {
    const solutions = await prisma.saaSSolutions.findMany();
    res.status(200).json(solutions);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}

async function addSaaSSolution(req: NextApiRequest, res: NextApiResponse) {
  const token = req.headers.authorization;
  if (!token || !verifyToken(token).role.includes('admin')) {
    return res.status(403).json({ error: 'Admin privileges required' });
  }

  const { name, description, category, enterprise, smb } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  try {
    const solution = await prisma.saaSSolutions.create({
      data: { name, description, category, enterprise, smb }
    });
    res.status(201).json(solution);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}

async function updateSaaSSolution(req: NextApiRequest, res: NextApiResponse) {
  const token = req.headers.authorization;
  if (!token || !verifyToken(token).role.includes('admin')) {
    return res.status(403).json({ error: 'Admin privileges required' });
  }

  const { id } = req.query;
  const { name, description, category, enterprise, smb } = req.body;

  try {
    const solution = await prisma.saaSSolutions.update({
      where: { id: Number(id) },
      data: { name, description, category, enterprise, smb }
    });
    res.status(200).json(solution);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}

async function deleteSaaSSolution(req: NextApiRequest, res: NextApiResponse) {
  const token = req.headers.authorization;
  if (!token || !verifyToken(token).role.includes('admin')) {
    return res.status(403).json({ error: 'Admin privileges required' });
  }

  const { id } = req.query;

  try {
    await prisma.saaSSolutions.delete({ where: { id: Number(id) } });
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}