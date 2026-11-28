import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const SKOOL_URL = 'https://www.skool.com/disgustingly-paid/about';
const SLUG = 'how-to-build-your-own-footage-bot';

const TOP_CTA = `This is a written tutorial for doing this yourself. The full video tutorial and the Scout plugin itself, ready to install, are both inside my Skool community. Check it out here: [[Join Disgustingly Paid on Skool|${SKOOL_URL}]]`;

const ANCHOR_STEP1_END = `Then confirm you can see the folders and videos. Do not
download or copy anything yet.
\`\`\``;

const AFTER_STEP1 = `${ANCHOR_STEP1_END}

This is the written version of Step 1. I walk through the real sign-in and invite flow on video, and I share the connector plugin itself, inside Disgustingly Paid. Check it out here: [[Join here|${SKOOL_URL}]]`;

const ANCHOR_STEP3_END = `Freeze the header row so it stays visible when you scroll, and turn on filters. That's what makes the sheet searchable.`;

const AFTER_STEP3 = `${ANCHOR_STEP3_END}

The spreadsheet template with every one of these columns already built, plus the video of me filling it in with real footage, lives inside my Skool community. Check it out here: [[Join Disgustingly Paid on Skool|${SKOOL_URL}]]`;

const ANCHOR_STEP5_END = `If you only mean that one file, say so. If you mean the whole outfit, room, or day, say that too.`;

const AFTER_STEP5 = `${ANCHOR_STEP5_END}

Want the usage log and banned list as ready-made templates instead of building them from scratch? They're inside Disgustingly Paid, along with the video walkthrough. Check it out here: [[Join here|${SKOOL_URL}]]`;

const ANCHOR_END = `If you correct the bot, ask it to save the lesson so the next video starts where this one ended.`;

const AFTER_END = `${ANCHOR_END}

This is a written tutorial for doing this yourself. The full video tutorial and the Scout plugin itself are in my Skool community. Check it out here: [[Join Disgustingly Paid on Skool|${SKOOL_URL}]]`;

async function main() {
  const existing = await prisma.blogPost.findUnique({ where: { slug: SLUG } });

  if (!existing) {
    throw new Error('Post not found');
  }

  let content = existing.content;

  for (const [anchor, label] of [
    [ANCHOR_STEP1_END, 'Step 1 end'],
    [ANCHOR_STEP3_END, 'Step 3 end'],
    [ANCHOR_STEP5_END, 'Step 5 end'],
    [ANCHOR_END, 'article end'],
  ] as const) {
    if (!content.includes(anchor)) {
      throw new Error(`Anchor not found: ${label}`);
    }
  }

  content = content.split(ANCHOR_STEP1_END).join(AFTER_STEP1);
  content = content.split(ANCHOR_STEP3_END).join(AFTER_STEP3);
  content = content.split(ANCHOR_STEP5_END).join(AFTER_STEP5);
  content = content.split(ANCHOR_END).join(AFTER_END);
  content = `${TOP_CTA}\n\n${content}`;

  const post = await prisma.blogPost.update({
    where: { slug: SLUG },
    data: { content },
  });
  console.log('Updated:', post.slug);
}

main().finally(() => prisma.$disconnect());
