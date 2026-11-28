import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const content = `I went from $170K to $700K+ in one year. These are the 5 podcasts responsible.

This list is for the girls who know they want more but don't know where to start. Not generic "listen to more podcasts" advice. Five specific episodes, what each one actually changed for me, and the exact prompt I used to turn the episode into action instead of just a good listen.

## 1. The Underrated Money Making Skill In 2026 (My First Million)

For the girl who can do the work but worries AI will make her replaceable.

Sam Parr argues that taste is your moat in the age of AI. He breaks down how to build it: study the work you admire, learn the rules behind it, then decide which rules to break.

Listen to this when everyone has the same tools and you need a way to stand out.

Ask Chat:

\`\`\`
Here are 5 creators, brands, or products whose work I admire: [paste].
Using the ideas from The Underrated Money Making Skill In 2026, break
down the rules that make each one work, show me what they have in
common, and give me a 14-day practice to build my own taste in my
field.
\`\`\`

## 2. #415 How Elon Thinks (Founders)

For the girl whose to-do list keeps getting longer but her results don't.

David Senra goes through Elon's ideas in his own words, including his 5-step process: question every requirement, delete, simplify, speed up, and only then automate. Most people jump straight to automating things that shouldn't exist.

Listen to this when you're busy but not moving forward.

Ask Chat:

\`\`\`
Here's everything I do in a typical week for my career or business:
[paste]. Using Elon Musk's 5-step process from the How Elon Thinks
episode of Founders, question each task, tell me what to delete,
simplify what's left, and only then show me what to automate with AI.
\`\`\`

## 3. Babylist: Natalie Gordon (How I Built This with Guy Raz)

For the girl with a business idea she keeps saying she'll start "when things calm down."

Natalie Gordon was a software engineer who coded the first version of Babylist during her son's nap time. She pitched 10 bloggers to get her first users, and she didn't go full-time until it hit $3,000 a month. Today it's a billion dollar company.

Listen to this when you think you need more time to start.

Ask Chat:

\`\`\`
Here's my business idea, how many hours I have each week, and my
current income: [paste]. Using Natalie Gordon's approach from the
Babylist episode of How I Built This, help me design an MVP I can
launch in 30 days, a list of 10 people to pitch first, and the
monthly revenue number that would make it rational to go full-time.
\`\`\`

## 4. The Aspire Playbook: Mark Cuban (Aspire with Emma Grede)

For the girl who's still using AI like a search bar.

Mark Cuban explains what most founders get wrong on day one, why understanding AI is now non-negotiable, and exactly when it makes sense to quit your day job. Emma Grede said this episode changed how urgently she uses AI.

Listen to this when you know AI matters but haven't built it into your business yet.

Ask Chat:

\`\`\`
Here's what my business does and the tasks that take up most of my
week: [paste]. Using Mark Cuban's advice from Aspire with Emma Grede,
show me which tasks AI can take over, which ones I should keep doing
myself, and an honest readiness check on whether I'm ready to leave
my day job.
\`\`\`

## 5. $1.5B+ Investor: "This is Why Elon Wins" (My First Million)

For the girl who spends 3 months planning something she could test in 3 days.

Billion-dollar investor James Currier tracked 48 founder traits and found that speed predicted success more than any other. He argues that school and corporate jobs set our sense of "fast" way too low.

Listen to this when you're overthinking instead of shipping.

Ask Chat:

\`\`\`
Here's a goal I've been planning for a while and what I've done so
far: [paste]. Using James Currier's ideas from This is Why Elon Wins
on My First Million, show me where my speed bar is too low, turn my
plan into a 7-day test I can launch this week, and tell me what
result means I should keep going.
\`\`\`

## The pattern across all five

None of these are "motivation." Each one hands you a rule you can test against your own week: build taste on purpose, delete before you automate, start before you feel ready, let AI touch more of the business than you think, and treat speed itself as a skill. The prompts above turn the listen into a next step, so the episode doesn't just sit there as something that was interesting for an hour.`;

async function main() {
  const slug = '5-podcasts-170k-to-700k';

  const data = {
    title: '5 Podcasts That Took Me From $170K to $700K+ in a Year',
    excerpt:
      "For the girls who know they want more but don't know where to start. Five specific podcast episodes, what each one changed for me, and the exact prompt to turn the listen into a next step.",
    content,
    author: 'Nyaradzo',
    category: 'Career',
    tags: JSON.stringify(['podcasts', 'career growth', 'AI', 'productivity', 'business']),
    featured: false,
  };

  const existing = await prisma.blogPost.findUnique({ where: { slug } });

  if (existing) {
    await prisma.blogPost.update({ where: { slug }, data });
    console.log('Updated:', slug);
  } else {
    const post = await prisma.blogPost.create({ data: { slug, ...data } });
    console.log('Created:', post.slug);
  }
}

main().finally(() => prisma.$disconnect());
