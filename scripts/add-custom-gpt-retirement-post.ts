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

const OPENAI_FAQ =
  'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq';

const content = `${SKOOL_CTA}

If you've spent hours building, training, and refining a custom GPT, the last thing you want is to lose all that work.

OpenAI is retiring the custom GPT format on December 11, 2026. But that doesn't mean you have to say goodbye to the AI tools you've built.

Whether you've created an AI business coach, a personal assistant, a content strategist, or even an AI version of your future self, here are three ways to preserve it.

## 1. Migrate your custom GPT into a plugin

This is the most straightforward option if you want to continue using your custom AI within ChatGPT.

Here's how:

1. Head to [My GPTs](https://chatgpt.com/gpts/mine).
2. Select the custom GPT you want to preserve.
3. Look for the **Migrate to plugin** option.
4. Review your transferred instructions, knowledge files, and integrations.
5. Install your new plugin.
6. Test it using the same prompts you would give your original GPT.

After migrating, compare the responses from your original GPT and your new plugin to make sure it still behaves the way you intended.

Don't assume every feature will transfer seamlessly. According to [OpenAI's own migration FAQ](${OPENAI_FAQ}), a few things need your attention:

- **Custom actions do not transfer.** If your GPT calls an external API, you will need to rebuild that integration with a supported connector or your own MCP server.
- **Conversation starters and past chats may not copy over.** Save the ones you care about yourself.
- **Your GPT must be published to migrate.** A draft cannot go through the flow directly.
- **The original becomes read-only once migrated.** It keeps working until the retirement date, but you can no longer edit or delete it.

## 2. Turn your custom GPT into a ChatGPT Project

If your custom GPT is something you use regularly for ongoing personal or business decisions, a ChatGPT Project may actually be a better fit.

Projects allow you to keep instructions, reference documents, related conversations, and ongoing context in one dedicated space.

To recreate your GPT as a Project:

- Create a new Project in ChatGPT.
- Copy your original GPT's instructions into the Project instructions.
- Upload its original knowledge files.
- Add summaries of important previous conversations.
- Test and refine its responses.

This is particularly useful for AI business advisors, personal coaches, content strategists, and other assistants that benefit from understanding how your life or business evolves over time.

## 3. Build your own standalone AI

If you want more ownership over your AI, this might be the perfect opportunity to build something outside of ChatGPT altogether.

You could use:

- **An AI API** to power the intelligence.
- **Supabase** to store persistent memory and knowledge.
- **A custom interface** to interact with your AI.
- **External integrations** to give your AI access to additional tools and capabilities.

This requires more setup, but it gives you greater control over how your AI operates, remembers information, and interacts with other applications.

It also reduces your dependence on any single platform's product decisions.

## Whatever you do, back up your custom GPT

Before December 11, independently save:

- Your complete custom GPT instructions.
- All uploaded knowledge files.
- Custom actions and API configurations.
- Your conversation starters.
- Important past conversations.
- Examples of your favorite responses.
- Any frameworks or methodologies you've taught your GPT.

I would recommend keeping these in a dedicated Google Drive folder so you always have everything necessary to recreate your AI.

## What I'm personally doing

One of my favorite custom GPTs is an AI version of my future self. It's designed to help me make decisions through the lens of the person I'm working toward becoming.

Rather than losing that AI, my approach would be to preserve its personality and decision-making frameworks as a plugin while creating a dedicated Project where its context can continue to evolve.

That gives me both a reusable AI and a space for ongoing conversations.

## The bigger lesson

As we build more of our lives and businesses around AI, we need to start treating the systems we create as digital assets.

Your prompts, instructions, knowledge bases, workflows, and frameworks have value independent of the platform they're hosted on.

The goal shouldn't just be to build incredible AI tools. It should be to build incredible AI tools that you can take with you.

Platforms will change. Features will disappear. Your intellectual property shouldn't have to disappear with them.

**December 11 is the deadline. Back up your custom GPTs before then.**

If you want more of this, I share the builds, the prompts, and the parts that break inside my community.

${SKOOL_CTA}`;

async function main() {
  const slug = 'custom-gpts-retiring-how-to-keep-yours';

  const data = {
    title: "Custom GPTs Are Going Away on December 11. Here's How to Keep Yours.",
    excerpt:
      'OpenAI retires the custom GPT format on December 11, 2026. Three ways to preserve the AI tools you built, what actually transfers in the migration and what does not, and the backup checklist to run before the deadline.',
    content,
    author: 'Nyaradzo',
    category: 'Tech',
    tags: JSON.stringify([
      'AI',
      'ChatGPT',
      'custom GPTs',
      'OpenAI',
      'plugins',
      'backup',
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
