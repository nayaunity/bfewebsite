import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const SLUG = '5-podcasts-170k-to-700k';

const MFM_SHOW_URL = 'https://open.spotify.com/show/3mliji9352UAk3XnWElnDV';
const HIBT_SHOW_URL = 'https://open.spotify.com/show/6E709HRH7XaiZrMfgtNCun';

const replacements: [string, string][] = [
  [
    '## 1. The Underrated Money Making Skill In 2026 (My First Million)\n',
    `## 1. The Underrated Money Making Skill In 2026 (My First Million)\n\nListen on Spotify: [My First Million](${MFM_SHOW_URL})\n`,
  ],
  [
    '## 2. #415 How Elon Thinks (Founders)\n',
    '## 2. #415 How Elon Thinks (Founders)\n\nListen on Spotify: [Founders, episode 415](https://open.spotify.com/episode/6uZ7C0MNpQyFqJmsB1LFL1)\n',
  ],
  [
    '## 3. Babylist: Natalie Gordon (How I Built This with Guy Raz)\n',
    `## 3. Babylist: Natalie Gordon (How I Built This with Guy Raz)\n\nListen on Spotify: [How I Built This with Guy Raz](${HIBT_SHOW_URL})\n`,
  ],
  [
    '## 4. The Aspire Playbook: Mark Cuban (Aspire with Emma Grede)\n',
    '## 4. The Aspire Playbook: Mark Cuban (Aspire with Emma Grede)\n\nListen on Spotify: [Aspire with Emma Grede](https://open.spotify.com/episode/3zaBpNmJ47wIjc3g95F8B6)\n',
  ],
  [
    '## 5. $1.5B+ Investor: "This is Why Elon Wins" (My First Million)\n',
    `## 5. $1.5B+ Investor: "This is Why Elon Wins" (My First Million)\n\nListen on Spotify: [My First Million](${MFM_SHOW_URL})\n`,
  ],
];

async function main() {
  const existing = await prisma.blogPost.findUnique({ where: { slug: SLUG } });

  if (!existing) {
    throw new Error('Post not found');
  }

  let content = existing.content;

  for (const [oldText, newText] of replacements) {
    if (!content.includes(oldText)) {
      throw new Error(`Anchor not found: ${oldText.slice(0, 60)}`);
    }
    content = content.replace(oldText, newText);
  }

  const post = await prisma.blogPost.update({
    where: { slug: SLUG },
    data: { content },
  });

  console.log('Updated:', post.slug);
}

main().finally(() => prisma.$disconnect());
