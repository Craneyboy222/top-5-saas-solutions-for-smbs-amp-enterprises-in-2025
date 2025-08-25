import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      return res.status(200).json({ message: 'Retrieve orders - functionality not implemented yet' });
    case 'POST':
      return res.status(201).json({ message: 'Create order - functionality not implemented yet' });
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}