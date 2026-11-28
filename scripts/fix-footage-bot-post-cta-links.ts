import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const SLUG = 'how-to-build-your-own-footage-bot';

async function main() {
  const existing = await prisma.blogPost.findUnique({ where: { slug: SLUG } });

  if (!existing) {
    throw new Error('Post not found');
  }

  const bracketPattern = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  const matchesBefore = existing.content.match(bracketPattern) || [];

  if (matchesBefore.length === 0) {
    throw new Error('No [[Label|url]] occurrences found, nothing to fix');
  }

  const content = existing.content.replace(bracketPattern, (_full, label, url) => {
    return `[${label.trim()}](${url.trim()})`;
  });

  const post = await prisma.blogPost.update({
    where: { slug: SLUG },
    data: { content },
  });

  console.log('Fixed', matchesBefore.length, 'CTA link(s) in:', post.slug);
}

main().finally(() => prisma.$disconnect());
