/* Product seed data */

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function seedSaaSSolutions() {
  const saasSolutions = [
    { name: 'Solution A', description: 'Description for Solution A', category: 'CRM', enterprise: true, smb: true },
    { name: 'Solution B', description: 'Description for Solution B', category: 'ERP', enterprise: false, smb: true },
    { name: 'Solution C', description: 'Description for Solution C', category: 'Marketing', enterprise: true, smb: false }
  ];

  for (const saas of saasSolutions) {
    await prisma.saasSolutions.create({ data: saas });
  }
}