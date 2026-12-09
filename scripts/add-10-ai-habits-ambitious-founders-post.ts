import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const slug = '10-ai-habits-of-disgustingly-ambitious-founders';

const content = `Ten AI habits I keep seeing in the founders who are disgustingly ambitious about what they are building. They start obvious and get progressively more niche, so if the first two or three sound familiar, stay with me. The last four are the ones almost nobody has set up yet.

Every habit comes with the prompt to start it, because this is not a list to admire. It is a list to run.

## 1. Building a Future-You GPT

So the advice you get is tailored to the person you want to become, not the person you are right now.

Most people open a chat, describe their current situation, and get advice calibrated to their current situation. A Future-You GPT is loaded with your one-year vision, your income target, your standards, and the problems that version of you has already solved. Same question, completely different answer.

Ask Chat:

\`\`\`
Act as me, one year from now. Here is where I am today: [current income,
role, audience size, biggest constraint]. Here is where I will be in 12
months: [specific vision with numbers and dates]. From now on, answer
every question as that version of me, the one who already made the jump.
When I bring you a decision, tell me what she would do, what she would
delegate, and what she would refuse to spend an hour on.
\`\`\`

The full build is here: [Vision boards are cool, but have you ever created a GPT of you 1 year from now?](/blog/create-a-gpt-of-your-future-self)

## 2. Building a second brain

So you stop relying on a disorganized notes app or on things just sticking in your head.

The point is not storage. The point is that once your reading, saved posts, voice notes, and meeting notes live in one searchable place, you can finally see the patterns in your own thinking and keep track of what you are actually consuming.

Ask Chat:

\`\`\`
Here is a raw dump of everything I have saved, read, or written down in
the last 30 days: [paste notes, links, voice note transcripts]. Group it
into themes, name the 3 ideas I keep circling back to without realizing
it, flag what I keep saving but never acting on, and give me a folder
structure I can keep using going forward.
\`\`\`

The detailed version is here: [The Complete Guide to Building Your Second Brain](/blog/complete-guide-building-your-second-brain)

## 3. Taking a personality test and feeding it to AI

So you find out where your unfair advantage is and start taking on projects that capitalize on it.

Your results are not a personality quiz for fun. They are a specification document for how you work best, and AI can read them that way.

Ask Chat:

\`\`\`
Here are my results from [test name, for example Big Five, CliftonStrengths,
Enneagram, MBTI]: [paste full results]. Here is what I do for work and the
projects on my plate: [paste]. Based on my results, tell me where my unfair
advantage actually is, which 2 projects on my list match it, which ones I
should hand off because they fight my wiring, and 3 new projects I should
be taking on instead.
\`\`\`

This is the prompt I ran on myself: [I Earn 60K a Month Running My Life Like a Startup](/blog/60k-month-personality-test-prompt)

## 4. Building an AI content editor

Because a 72 hour turnaround time is too long, and spending 5 of your own hours editing is not a good use of your very expensive time.

The habit is not "use an AI editing app." It is building an editor that knows your style guide, your hook formats, your pacing, and your banned phrases, so the first cut comes back close to right.

Ask Chat:

\`\`\`
You are my content editor. Here are 5 pieces of my work that performed
well: [paste or link]. Reverse engineer my style guide from them: hook
structure, sentence length, pacing, how I open and close, words I use,
words I never use. Write it up as a checklist. From now on, when I paste
a raw draft or a transcript, edit it against that checklist and show me
what you changed and why.
\`\`\`

Two posts go deeper on this: [How to Build Your Own AI Content Team](/blog/ai-content-team-setup-guide) and [How to Build Your Own Footage Bot](/blog/how-to-build-your-own-footage-bot)

## 5. Turning every meeting into a list of content ideas

Because the things you say casually to other people are often genuinely good, and they could help a lot of people who will never be in that room.

You already pay for the notetaker. The habit is doing something with the notes besides filing them.

Ask Chat:

\`\`\`
Here are my meeting notes and transcript from this week: [paste]. Pull
out every moment where I explained something, pushed back on an
assumption, or told a story about my own experience. For each one, give
me the content idea it becomes, the hook, and which platform it fits.
Skip anything confidential, anything about a specific client, and
anything I was clearly still thinking out loud about.
\`\`\`

## 6. Giving your AI its own email address

So you can add it as a team member to your tools rather than having it pretend to be you.

This is the quiet one that unlocks everything else. Your AI gets its own identity, its own logins, and its own permissions, which keeps your most precious accounts secure without giving up the usefulness of the tools around you.

Ask Chat:

\`\`\`
I am setting up a dedicated email address for my AI assistant so it can
be added to my tools as its own team member. Here are the tools I use:
[paste list]. For each one, tell me whether it supports adding a
teammate, what permission level the assistant should get, what it should
never have access to, and the order I should set them up in.
\`\`\`

The full setup is here: [Give Your AI Its Own Email Address](/blog/give-your-ai-its-own-email-address)

## 7. Giving your AI its own spending cap

A virtual card with a monthly limit, so your assistant can buy what it needs to finish the job without touching your main account.

Then the actual habit: tracking which of its spending habits earns you money. Most people never review this, which is why they either give AI no budget at all or quietly leak money to tools nobody is using.

Ask Chat:

\`\`\`
Here is everything my AI assistant spent on in the last 30 days, with
amounts: [paste]. Here is what I earned and what shipped in the same
period: [paste]. Sort every line item into paid for itself, too early to
tell, or dead weight. Show me the math on the ones that paid for
themselves, tell me what to cancel today, and give me next month's cap.
\`\`\`

## 8. Turning every task you do twice into an AI skill

Because if you have done something twice, you will probably do it fifty more times.

Write the steps down once, and your AI (or your VA) can handle it from then on. Your own hours go back to the decisions only you can make.

Ask Chat:

\`\`\`
I am about to do this task for the second time: [describe the task].
Interview me about it. Ask me how I start, what I check, what the output
looks like when it is right, what makes me redo it, and the edge cases
that trip me up. Then write it up as a reusable skill: a title, when to
use it, numbered steps, the exact inputs you need from me, and the
quality bar it has to hit before it comes back to me.
\`\`\`

How I write these so the output is actually good: [How I Train My AI to Do Work Exceedingly Well](/blog/how-i-train-my-ai-to-do-excellent-work)

## 9. Having AI sweep your meetings, emails and DMs for the promises you made

Because the more people you talk to, the more "I'll send that over" moments slip through the cracks. A dropped follow-up can quietly cost you a deal, a collab, or someone's trust.

Ask Chat:

\`\`\`
Sweep everything I am pasting below for promises I made: meeting notes,
sent emails, and DMs from the last 7 days. [paste]. For each one, give me
who I promised, exactly what I said I would do, the date I said it, and
whether there is any evidence I already did it. Sort by how much it costs
me if I drop it, and write the follow-up message for the top 5.
\`\`\`

I built this as an agent that runs on its own: [How to Build Your Own Promise Keeper Agent](/blog/build-your-own-promise-keeper-agent)

## 10. Running a weekly CEO review with AI

Every Friday, give it your calendar, your revenue, your content numbers, and a quick voice note about how the week actually felt. Have it write you a board-style report.

You get to see which hours made you money or moved you closer to your goals, and cut the rest before next week starts. This is the most niche habit on the list and it is the one that changes the other nine, because it is the only one that tells you which of them is working.

Ask Chat:

\`\`\`
You are my board of directors. Here is my week: calendar export [paste],
revenue by source [paste], content performance [paste], and a transcript
of how the week felt [paste]. Write me a board-style review with these
sections: what moved the business, what consumed time and returned
nothing, the honest number I am avoiding, one decision I need to make
before Monday, and the three things that should not be on next week's
calendar. Be direct. Do not soften it.
\`\`\`

The system prompts behind mine are here: [My AI Board of Directors](/blog/ai-board-of-directors-system-prompts)

## Where to start

Do not try to install all ten this week. Pick in this order:

1. **Habit 6 first.** Give your AI its own email address, because habits 4, 5, 7, and 9 all need it to have its own identity in your tools.
2. **Then habit 8.** Every task you turn into a skill buys back hours you can spend building the rest.
3. **Then habit 10.** Once the weekly review is running, it will tell you which of the remaining habits is worth your time, instead of you guessing.

The founders who feel unreasonably far ahead are not using better models than you. They gave their AI an identity, a budget, a written set of skills, and a standing Friday meeting. That is the whole difference.`;

async function main() {
  const data = {
    title: '10 AI Habits of Disgustingly Ambitious Founders (They Get Progressively More Niche)',
    excerpt:
      'Ten AI habits I keep seeing in founders who are disgustingly ambitious, from a Future-You GPT to giving your AI its own spending cap and running a weekly CEO review. Each one comes with the prompt to start it.',
    content,
    author: 'Nyaradzo',
    category: 'Tech',
    tags: JSON.stringify(['AI', 'founders', 'automation', 'systems', 'productivity', 'AI agents']),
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
