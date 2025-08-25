import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with Top 5 SaaS solutions for SMBs &amp; enterprises in 2025", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
