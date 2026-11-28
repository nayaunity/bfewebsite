import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const SLUG = '5-podcasts-170k-to-700k';

const replacements: [string, string][] = [
  [
    'Listen on Spotify: [My First Million](https://open.spotify.com/show/3mliji9352UAk3XnWElnDV)\n\nFor the girl who can do the work',
    'Listen on Spotify: [The Underrated Money Making Skill In 2026](https://open.spotify.com/episode/5K8WTDslx5mGRl5Lc16vZP)\n\nFor the girl who can do the work',
  ],
  [
    'Listen on Spotify: [Founders, episode 415](https://open.spotify.com/episode/6uZ7C0MNpQyFqJmsB1LFL1)',
    'Listen on Spotify: [#415 How Elon Thinks](https://open.spotify.com/episode/6uZ7C0MNpQyFqJmsB1LFL1)',
  ],
  [
    'Listen on Spotify: [How I Built This with Guy Raz](https://open.spotify.com/show/6E709HRH7XaiZrMfgtNCun)',
    'Listen on Spotify: [Babylist: Natalie Gordon](https://open.spotify.com/episode/0zNmAERS0f0U31gfZbHH84)',
  ],
  [
    'Listen on Spotify: [Aspire with Emma Grede](https://open.spotify.com/episode/3zaBpNmJ47wIjc3g95F8B6)',
    'Listen on Spotify: [The Aspire Playbook: Mark Cuban](https://open.spotify.com/episode/3zaBpNmJ47wIjc3g95F8B6)',
  ],
  [
    'Listen on Spotify: [My First Million](https://open.spotify.com/show/3mliji9352UAk3XnWElnDV)\n\nFor the girl who spends 3 months planning',
    'Listen on Spotify: [$1.5B+ Investor: "This is Why Elon Wins"](https://open.spotify.com/episode/6kOcPTbXJ14zDLZLjS8L92)\n\nFor the girl who spends 3 months planning',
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
      throw new Error(`Anchor not found: ${oldText.slice(0, 70)}`);
    }
    content = content.replace(oldText, newText);
  }

  if (content.includes('open.spotify.com/show/')) {
    throw new Error('A show-level Spotify link is still present');
  }

  const post = await prisma.blogPost.update({
    where: { slug: SLUG },
    data: { content },
  });

  console.log('Updated:', post.slug);
}

main().finally(() => prisma.$disconnect());
