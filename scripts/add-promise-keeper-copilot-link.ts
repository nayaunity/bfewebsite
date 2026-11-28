import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL!,
  authToken: process.env.DATABASE_AUTH_TOKEN!,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const url = '/blog/promise-keeper-copilot-build-guide';

  const lowestOrder = await prisma.link.findFirst({
    orderBy: { order: 'asc' },
    select: { order: true },
  });
  const order = (lowestOrder?.order ?? 0) - 1;

  const existing = await prisma.link.findFirst({ where: { url } });

  const data = {
    title: 'Promise Keeper for Copilot: Build Guide',
    description: 'Build an agent that reads your meetings, email and chat, and emails you the promises you still owe. Native Microsoft 365 Copilot build guide.',
    url,
    category: 'AI',
    featured: true,
    order,
    isActive: true,
  };

  if (existing) {
    await prisma.link.update({ where: { id: existing.id }, data });
    console.log('Updated link:', existing.id, 'order', order);
  } else {
    const link = await prisma.link.create({ data });
    console.log('Created link:', link.id, 'order', order);
  }
}

main().finally(() => prisma.$disconnect());
