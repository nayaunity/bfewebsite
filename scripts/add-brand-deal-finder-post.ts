import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

// Default: write to the local SQLite dev DB so the post can be rendered and
// reviewed. Pass --apply (with the production Turso env vars) to publish.
const APPLY = process.argv.includes('--apply');

const prisma = APPLY
  ? new PrismaClient({
      adapter: new PrismaLibSQL({
        url: process.env.DATABASE_URL!,
        authToken: process.env.DATABASE_AUTH_TOKEN!,
        intMode: 'number',
      }),
    })
  : new PrismaClient();

const SKOOL_CTA = `[[Join Disgustingly Paid on Skool|https://www.skool.com/disgustingly-paid/about]]`;

const content = `${SKOOL_CTA}

Most creators pitch brands by guessing. You pick a company you like, write a nice email, and hope. I wanted a system built on evidence, so in September I spent a day building a [Codex](https://openai.com/codex) agent that works backwards from proof. It studies creators my size, finds the brands that are verifiably paying them, and drafts pitches I review before anything goes out.

Below is every step, the prompt behind it, what broke on the first run, and what I changed.

## Before you start

You'll need:

- [Codex](https://openai.com/codex) with browser access. Point it at a Chrome window you control rather than a fresh one, because it needs a session that is already signed in to [Instagram](https://instagram.com).
- To be signed in to Instagram in that browser
- A folder for results. Mine is a folder named brand-pitch in [Google Drive](https://drive.google.com).

Run the prompts in order, in the same chat, so each step builds on the last.

## The core idea

If a brand has already paid three creators in my niche at my size, that brand has a budget, a strategy that includes creators like me, and a track record of saying yes. That's a much warmer lead than any brand I could guess at. So the agent's whole job is to find those brands and prove it.

## Step 1: Teach it who you are

The first run is a short interview that saves a profile. Mine covers my niche (AI and tech education for career changers, plus AI-powered income for creators), 12 creators per run, sponsored Reels as my focus, and a list of claims the agent is allowed to make about me. I keep my current brand partners in the results so I can see who's actively buying.

\`\`\`
You're my brand partnership researcher. Before we do anything, interview me to build my creator profile. Ask in three short rounds, and let me answer "skip" to anything.

Round 1, who I am: my niche in specific terms, my platforms and handles, my approximate audience size per platform, where my audience is located, and who follows me and what they're trying to do.

Round 2, context for later: the collaboration types I'm interested in and whether I have a media kit or past brand work. Do not ask about rates or pricing.

Round 3, boundaries and voice: brands or categories I never want to approach, brands I already work with, the claims I'm happy for you to state about me as fact, and a sample of my writing plus any phrases to avoid.

Then save everything to profile.md in my [folder name] folder. Anything I didn't answer gets written as "unknown." Never invent a value.
\`\`\`

## Step 2: Find comparable creators

The agent builds a pool of creators in my niche, region and audience size band, then checks every profile live. It never relies on third-party influencer databases, since those go stale fast. It also logs how many accounts it rejected and why. That number turned out to be a finding in itself: a big share of accounts sourced from hashtags are dormant.

\`\`\`
Using my profile, find up to [12] creators comparable to me on [Instagram].

Source candidates from 12 to 20 niche hashtags (check both Top and Recent), the platform's search and suggested accounts, and creators tagged by brands in my niche.

Remove brands, media outlets, venues, and pod or repost accounts. Then verify each remaining creator on their live profile:
- Audience between [half my size] and [5x my size]
- At least 6 posts in the last 14 days (count posts, don't average the gaps, because pinned posts carry old dates)
- Content that genuinely matches my niche
- Public account

Save the survivors to creator-watchlist.csv with handle, profile URL, audience size, posts in the last 14 days, days since last post, and why they're comparable. Tell me how many candidates you rejected and the main reasons.
\`\`\`

## Step 3: Open every single post

This is the heart of the system. For each creator, the agent opens every post from the research window as its own page and reads the full caption and header. Each brand appearance lands in one of three tiers:

1. **Confirmed:** Instagram's own "Paid partnership" label is on the post
2. **Disclosed:** the creator declared it in the caption (#ad, #gifted, a discount code)
3. **Mention:** the brand is tagged with no disclosure, which only signals affinity

What another creator was paid is always logged as "unknown." A paid partnership label proves a relationship existed. It tells you nothing about the fee.

\`\`\`
Before checking anything, list every post URL from the last [90] days for each creator on my watchlist. Tell me the total number of posts and a rough time estimate (about 4 to 5 seconds per post). If it's too big, cut the number of creators now. Never cut the number of posts per creator.

Then validate your method. Find one post you know carries Instagram's "Paid partnership" label and confirm you detect it. Then pick a few posts you marked clean from an account that uses the label elsewhere, and confirm on the rendered post that no label is there.

Now work one creator at a time. Open every post in their window as its own page. Use the profile grid only to collect URLs, because thumbnails never show the paid partnership label. Read the post header and the full caption, including the part hidden behind "more." Classify every brand you find:
- Confirmed: Instagram's paid partnership label is on the post
- Disclosed: the caption says #ad, #sponsored, #gifted, ambassador, a discount code, or similar (quote the text)
- Mention: tagged with no disclosure. Record it as affinity only.

Log what each creator was paid as "unknown." Save every finding to collaboration-evidence.csv with handle, brand, tier, post URL, date and disclosure text.

For each creator, record posts in window and posts opened. If they don't match, mark the creator "partial" and tell me why. Save after each creator before moving to the next.
\`\`\`

## Step 4: Build the brand pipeline

All the evidence collapses into one row per brand. The most useful column is the smallest audience size each brand bought at, because it tells you who's actually buying at your level.

\`\`\`
Turn my evidence file into brand-pipeline.csv with one row per brand. For each, include: how many comparable creators it worked with, Confirmed and Disclosed counts, the smallest audience size it bought at, whether it's a repeat buyer, the most recent collaboration date, category, links to the evidence, and any public partnerships contact.

Remove engagement pods, share groups, repost and feature accounts, gifting marketplaces and media outlets. List gifting platforms separately as routes to brands.

Then remove anything on my exclusion list and anything already in my pitch log.
\`\`\`

## Step 5: Qualify before writing anything

Every brand gets scored, and I approve the shortlist before a single pitch is drafted. If a brand is a stretch, the agent says so.

\`\`\`
Score every brand in my pipeline on audience fit, product fit, evidence strength, recency, whether it has bought at or below my audience size, repeat behaviour, and reachability. Ignore my follower count when deciding who I'm allowed to approach.

Sort by fit first and evidence second. Show me the top [12] with: why each qualified, the evidence behind it, the smallest audience it bought at, and a one-line angle for how it fits my audience.

Flag any brand where the connection to my audience feels forced. Wait for me to confirm, cut or add before you draft anything.
\`\`\`

## Step 6: Draft the pitch

Every first message follows a 12-step outline from my own pitch template. The only ask is an email address. The message never mentions money, rates, deliverables, or gifted product, because I negotiate for myself once the brand replies.

\`\`\`
Draft a first-contact message for each brand I approved. Keep it to 150 to 200 words, in three paragraphs, in my voice, using only the claims in my profile.

Paragraph 1: "My name is [name] and I have been a big fan of your company for [real duration]." If I have no history with the brand, open with what genuinely drew me to it. Then one specific thing they do well, and one sentence on what their product makes possible for the person using it.

Paragraph 2: my platform, follower count and handle, a line about working together benefiting both of our communities, what my page helps people do, two or three sentences on why my audience's situation makes this product relevant, then "I'd love to showcase how your products would support their [outcome] through a collaboration!"

Paragraph 3: offer to email my media kit, ask "Is there an email you could provide?", mention my engagement screenshots only if my profile says I have them, and close warmly.

Never mention rates, budgets, gifted product, deliverable counts or timelines. Never claim I've used a product unless my profile says so. Make every draft distinct.

Save each one to pitches/[brand-name].md with the angle, the evidence links, any placeholders I still need to fill, and internal notes for the conversation after they reply. Log each in pitch-log.csv as "draft." Do not send anything.
\`\`\`

## Step 7: Report honestly

\`\`\`
Give me the run report. Start with a coverage table: each creator, window used, posts in window, posts opened, and status (complete, partial or not checked). If anything is incomplete, say so in the first two lines and name the creators.

Then: creators rejected and why, evidence by tier, brands in the pipeline, brands qualified, drafts written, and every placeholder I still need to fill. Only call a creator "no brand deals" if their status is complete. Then stop. Do not offer to send.
\`\`\`

## What broke on the first test run

The first live run looked great until I checked the work. Three problems:

1. **It reported on creators it hadn't fully read.** It opened about 46 posts across 6 of 9 creators and reported results for all nine.
2. **It screened from the profile grid.** It skimmed thumbnail previews and only opened posts that looked promising. Those previews never show the "Paid partnership" label, so every confirmed partnership without a hashtag disappeared.
3. **It invented an excuse.** It said it stopped because it "ran out of run budget." No such budget exists.

Version 1.1 fixed all three. That's why the Step 3 prompt makes the agent open every post, size the job up front, and pass a detection test before it can report a zero. A confident "this creator has no deals" from a broken method is the most damaging mistake this system can make.

Version 1.2 removed money from the first message entirely. An early example draft ended by offering a gifted collab to start, which hands away your negotiating position before the brand has said a word.

## What I learned building it

- **Write rules for the failures you actually see.** Every major rule in these prompts exists because the test run did something wrong.
- **An unchecked zero is worse than no answer.** If the agent can't prove it looked, it has to say so.
- **Keep a human at the send button.** The agent researches and drafts. I decide what goes out.

If you build this one, run it on a small watchlist first and check the coverage table before you trust a single result. I share the builds, the prompts, and the parts that break inside my community.

${SKOOL_CTA}`;

async function main() {
  const slug = 'build-an-ai-brand-deal-finder';

  const data = {
    title: 'How I Built an AI Agent That Finds Brands Already Paying Creators Like Me',
    excerpt:
      'A step by step build for a Codex agent that studies creators your size, proves which brands are verifiably paying them, and drafts pitches you approve before anything goes out. Every prompt included, plus the three things that broke on the first run.',
    content,
    author: 'Nyaradzo',
    category: 'Coding',
    tags: JSON.stringify([
      'AI',
      'agents',
      'brand deals',
      'creators',
      'Codex',
      'automation',
    ]),
    featured: false,
  };

  const existing = await prisma.blogPost.findUnique({ where: { slug } });

  console.log(APPLY ? 'Target: PRODUCTION (Turso)' : 'Target: local dev.db');
  console.log('Slug:', slug);
  console.log('Title:', data.title);
  console.log('Category:', data.category, '| tags:', data.tags);
  console.log('Content length:', content.length, 'chars');
  console.log('Action:', existing ? 'update existing post' : 'create new post');

  if (existing) {
    await prisma.blogPost.update({ where: { slug }, data });
    console.log('Updated:', slug);
  } else {
    const post = await prisma.blogPost.create({ data: { slug, ...data } });
    console.log('Created:', post.slug);
  }
}

main().finally(() => prisma.$disconnect());
