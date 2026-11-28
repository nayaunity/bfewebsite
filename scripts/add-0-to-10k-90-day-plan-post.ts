import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL!,
  authToken: process.env.DATABASE_AUTH_TOKEN!,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const SKOOL_CTA = `[[Join Disgustingly Paid on Skool|https://www.skool.com/disgustingly-paid/about]]`;

const content = `${SKOOL_CTA}

This one is for the girl who wants her first $10K month online. It starts with what you already know.

My starting point was a skill I had picked up recently. Mine was coding. I went from learning to code to gaining 50K followers in 6 months, and this plan lays out that same sequence so you can follow it from Day 1.

There are five moves, one revenue target, and a copy-and-paste AI prompt at the end that builds your personal 90-day plan.

## Move 1: name your skill (start: Day 1)

Find one thing you do easily now that was hard 6 months ago. The distance between who you were then and who you are now is your teaching material. Pick one on Day 1 and refine it as you go.

## Move 2: show your steps (post daily)

Post the exact steps you took so others can follow. Useful beats polished, and posting daily gives you the volume to learn what lands.

Write every post for you, six months ago. She is your buyer.

## Move 3: the freebie (launch: Day 1)

Trade a free resource for emails. It costs $0 and you can build it fast with AI tools like [Claude](https://claude.ai) or [ChatGPT](https://chatgpt.com). Done beats perfect when you are starting on Day 1.

## Move 4: the signal (listen: Day 45)

At Day 45, stop broadcasting for a moment and listen. Look for repeat asks: the things people keep asking you to help them do, beyond the things they ask to learn.

The questions that keep showing up in your DMs are your next offer.

## Move 5: the offer (sell: Day 60)

Launch a small paid version of what your people keep asking for, then pitch brands whose tools help those same people.

The math:

- 50 sales x $100 = $5,000
- 2 collabs x $2,500 = $5,000
- Total: $10,000

That is a $10K month that can be scaled up to $60K a month. If your audience is small, adjust the price, the sales volume and the number of collabs until the goal fits where you are today.

## The 90 days at a glance

- **Day 1:** name your skill, start posting, launch your freebie
- **Days 1 to 90:** post daily, showing your steps
- **Day 45:** listen for repeat asks
- **Day 60:** launch your offer and pitch brands

## The prompt

Copy everything between the lines below and paste it into [Claude](https://claude.ai) or [ChatGPT](https://chatgpt.com). It will interview you one question at a time, then build your plan.

\`\`\`
You are my business coach. I want to go from $0 to my first $10K month online in 90 days, and I want a plan I can start today.

Use this framework, in this order:

Move 1, the skill (Day 1): Help me find one thing I do easily now that was hard 6 months ago. This becomes what I teach.

Move 2, the story (Day 1 to 90): Show my steps. I post the exact steps I took so others can follow. Useful beats polished. I post daily.

Move 3, the freebie (launch Day 1): A free resource I trade for emails, built fast with AI tools. Done beats perfect.

Move 4, the signal (Day 45): Listen for what people keep asking me to help them DO, not just learn. Repeat asks in my DMs become my next offer.

Move 5, the offer (Day 60): Launch a small paid version, then pitch brands whose tools help my people. Target math: 50 sales x $100 plus 2 brand collabs x $2,500 = $10K.

Before you build anything, interview me. Ask one question at a time and wait for my answer. Cover:
1. What I do easily now that I struggled with 6 months ago
2. Who I was 6 months ago and what she was stuck on (she is my buyer)
3. My audience size and main platform, even if it is zero
4. How many hours per week I can commit
5. The tools I already use

Then give me:
- Three skill options, with the one you would pick and why
- A Day 1 launch checklist (first post, freebie idea, email capture)
- 14 days of daily post ideas based on my real steps, with a hook for each
- My free resource: title, format, full outline, and a prompt I can use to build it with AI in under an hour
- A Day 45 checklist for spotting repeat asks in my DMs, comments and replies, and turning them into an offer
- My Day 60 offer: name, price, what is inside, and a launch plan to reach 50 sales at $100, scaled to my audience size
- A brand pitch plan: 5 types of brands whose tools help my audience, plus a pitch outline for 2 collabs at $2,500
- A week-by-week calendar for all 90 days

If my audience is small, tell me how to adjust the math (price, volume, number of collabs) so the goal stays honest. Use plain language and sentence case.
\`\`\`

## How to use it

1. Paste the prompt into a new chat.
2. Answer each question as it comes. Specific answers produce a specific plan.
3. Save the calendar it gives you and start with Day 1 today.

Dream life, engineered.

${SKOOL_CTA}`;

async function main() {
  const slug = 'go-from-0-to-10k-in-90-days';
  const existing = await prisma.blogPost.findUnique({ where: { slug } });

  const data = {
    title: 'Go From $0 to $10K in 90 Days: The 5-Move Plan',
    excerpt:
      "The exact 5-move plan to turn one skill into your first $10K month online, plus the copy-paste AI prompt that builds your personalized 90-day calendar.",
    content,
    author: 'Nyaradzo',
    category: 'Career',
    tags: JSON.stringify(['AI', 'personal brand', 'content creation', 'income', 'side hustle']),
    featured: false,
  };

  if (existing) {
    await prisma.blogPost.update({ where: { slug }, data });
    console.log('Updated:', slug);
  } else {
    const post = await prisma.blogPost.create({ data: { slug, ...data } });
    console.log('Created:', post.slug);
  }
}

main().finally(() => prisma.$disconnect());
