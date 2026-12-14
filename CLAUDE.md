# Claude Code Project Instructions

## Emails

**NEVER send emails without explicit user approval.** When asked to draft, compose, or write an email, ONLY output the draft text. Do NOT call the Resend API or any email-sending code. Wait for the user to explicitly say "send it" or "looks good, send" before executing. This applies to ALL emails — user communications, notifications, updates, everything. No exceptions.

## Testing

**Always test changes before asking to commit/deploy.** If you modified worker logic (apply-engine, career-browser, browse-loop), form handling, or UI components — test it with Playwright or a local dev server before saying "ready to commit." Do not wait to be told to test. If you can't test it end-to-end (e.g., requires a real user session), explain what you tested and what you couldn't.

## Copywriting

**Never use em-dashes (` — `) in any user-facing copy.** This covers emails (subject lines + bodies), UI banners, button text, modals, alerts, error messages, blog posts, marketing copy, and anything rendered to a real user. Replace with a period or restructure the sentence. Applies to every component in `src/`, every email template in `src/lib/`, every blog post written to the database. Code comments, plan files, HANDOFF.md, and other operator-only docs are exempt.

## Session Start Checklist

**At the start of every new session, read `HANDOFF.md` in the project root.** It contains the current state of the project, what was done in the last session, known issues, and next steps. This is critical context you need before making any changes.

## Production API Keys (Resend, Stripe, etc.)

When running scripts that call third-party APIs (Resend, Stripe, Anthropic, etc.), **never use `cut` to extract env var values**. Values may or may not be quoted and may contain `=` characters. Use this pattern instead:

```bash
RESEND_API_KEY=$(grep "^RESEND_API_KEY=" .env.production | head -1 | sed 's/^RESEND_API_KEY=//' | tr -d '"') \
STRIPE_SECRET_KEY=$(grep "^STRIPE_SECRET_KEY=" .env.vercel-prod | head -1 | sed 's/^STRIPE_SECRET_KEY=//' | tr -d '"') \
npx tsx -e "..."
```

**If an API key returns 400/401 (invalid)**, the local env files are stale. Pull fresh keys from Vercel:

```bash
vercel env pull .env.vercel-live --environment production
```

Then use `.env.vercel-live` as the source. **Always delete `.env.vercel-live` after use** (it contains all production secrets):

```bash
rm -f .env.vercel-live
```

## Database Architecture

This project uses **two separate databases**:

- **Local development**: SQLite file at `./dev.db` (configured in `.env` as `DATABASE_URL="file:./dev.db"`)
- **Production**: Turso (libsql) database (configured in `.env.production`)

**IMPORTANT**: These are completely separate databases. Data added locally does NOT sync to production.

## Adding Blog Posts

When adding a new blog post, you MUST add it to the **production Turso database** directly, not the local database.

Use this pattern:

```bash
DATABASE_URL=$(grep DATABASE_URL .env.production | cut -d'"' -f2) \
DATABASE_AUTH_TOKEN=$(grep DATABASE_AUTH_TOKEN .env.production | cut -d'"' -f2) \
npx tsx -e "
import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number'
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const post = await prisma.blogPost.create({
    data: {
      slug: 'your-post-slug',
      title: 'Your Post Title',
      excerpt: 'Short description...',
      content: \`Your markdown content here...\`,
      author: 'Nyaradzo',
      category: 'Tech',  // Options: Career, Tech, Life, Finance, Coding
      tags: JSON.stringify(['tag1', 'tag2']),
      featured: false,
    },
  });
  console.log('Created:', post.slug);
}

main().finally(() => prisma.\$disconnect());
"
```

## Blog Content Format

The blog renderer supports:
- `## Headings` and `### Subheadings`
- `**bold text**`
- `- Bullet lists` and `1. Numbered lists`
- Plain URLs (automatically converted to clickable links)
- Markdown links `[text](url)`
- Code blocks with triple backticks

## Adding Jobs

Use the `/add-jobs` skill to add new job listings. See `.claude/skills/add-jobs/SKILL.md` for full instructions.

**Quick reference for adding jobs to production:**

```bash
DATABASE_URL=$(grep DATABASE_URL .env.production | cut -d'"' -f2) \
DATABASE_AUTH_TOKEN=$(grep DATABASE_AUTH_TOKEN .env.production | cut -d'"' -f2) \
npx tsx -e "
import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number'
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const job = await prisma.job.create({
    data: {
      externalId: 'company-unique-id',
      company: 'Company Name',
      companySlug: 'company-name',
      title: 'Job Title',
      location: 'City, State',
      type: 'Full-time',
      remote: false,
      salary: '\$XX,XXX - \$XX,XXX',
      postedAt: new Date(),  // IMPORTANT: Always set this!
      applyUrl: 'https://application-url',
      category: 'Software Engineering',
      tags: JSON.stringify(['tag1', 'tag2']),
      source: 'manual',
      isActive: true,
    },
  });
  console.log('Created:', job.title);
}

main().finally(() => prisma.\$disconnect());
"
```

**IMPORTANT:** Always set `postedAt: new Date()` when creating jobs. Jobs without `postedAt` appear at the bottom of the list since jobs are sorted by `postedAt` descending.

### Creating Job Detail Pages

To create a dedicated page for a job:

1. Create directory: `src/app/jobs/{company-job-slug}/`
2. Add `page.tsx` and `ReminderForm.tsx` (use existing job pages as templates)
3. Update `src/app/jobs/JobBoard.tsx` to add the URL-to-page mapping in `internalJobPages`

### Job Categories

- `Software Engineering`
- `Data Science`
- `Product Management`
- `DevOps / SRE`
- `Design`

## Page Analytics Tracking

**IMPORTANT**: Whenever you create a new page (`page.tsx`), you MUST add analytics tracking so it appears in the admin panel. Follow the full instructions in `.claude/skills/add-page-tracking/SKILL.md`. Quick summary:

1. Add `<PagePresenceTracker page="<slug>" />` from `@/components/PagePresenceTracker`
2. Create a `PageViewTracker.tsx` client component that POSTs to `/api/blog/view` with the page slug and title
3. Add both components to the page JSX
4. Filter the slug out of blog analytics queries in `src/app/admin/analytics/page.tsx`
5. Add dedicated queries + UI section to the admin analytics page
6. Optionally add a quick-stat card to the admin dashboard (`src/app/admin/page.tsx`)

Do NOT skip this step. Every new page must be trackable from `/admin/analytics`.

## Theme & Styling

All new pages, components, and assets **must** follow the site's theme system. Never use hardcoded colors or inline styles for colors/backgrounds/borders.

- **Use CSS variables** for all colors: `var(--background)`, `var(--foreground)`, `var(--card-bg)`, `var(--card-border)`, `var(--cta-bg)`, `var(--accent)`, `var(--accent-hover)`, `var(--surface-warm)`, `var(--border-warm)`, `var(--dark-section-bg)`, `var(--dark-card-bg)`, `var(--dark-card-hover)`, `var(--gray-50)` through `var(--gray-800)`, accent variables like `var(--accent-blue-bg)`, etc.
- **Use Tailwind classes** for layout, spacing, and typography rather than inline styles.
- **Primary palette (approved December 13, 2026)**: butter yellow `#feffa8`, restrained internet blue `#1478aa`, ink `#292923`, paper `#fffef5`, desktop `#f2f0e9`. Use `var(--cta-bg)` for yellow buttons with `var(--cta-text)` dark text, and `var(--accent)` for blue links. Avoid large saturated blue sections.
- **Background**: `var(--background)` is warm desktop paper in light mode. Use the shared theme in `src/app/studio-site.css` and the studio components.
- **Headings**: bold Inter with Georgia italic accents. Body text inherits Inter. Use the `StudioHero`, `StudioWindow`, and `WindowBar` components for public pages.
- **Cards**: `bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl`
- **Dark mode**: The site supports light/dark via `data-theme` attribute on `<html>`. CSS variables automatically switch. Never hardcode colors; always use CSS variables.
- **Brand elements**: paper windows, blue folders, selection handles, restrained photo frames. `PinkFolder` keeps its historical component API but now renders the blue folder. Avoid the former pink/burgundy palette.
- **Page structure**: shared Navigation + hero + content + Footer. Match the Open Studio window/folder aesthetic. The mobile homepage keeps the photo collage banner with its headline below, outside the face area.

See `src/app/globals.css` for the full variable list.

## Deployment

**IMPORTANT**: NEVER commit, push, merge, or deploy unless the user explicitly asks you to. Do not chain these actions together automatically. Wait for explicit instructions for each step.

**Exception, set by Naya on November 28, 2026: blog post updates auto deploy.** New blog posts, edits to existing posts, and code changes whose only purpose is to make a post render correctly ship without asking: write the post to production Turso and run the full deploy chain below. Test first, then report what shipped. Everything else (features, pages, pricing, workers, infrastructure) still waits for an explicit instruction.

**CRITICAL**: Deployments MUST ALWAYS be made from the `main` branch. NEVER run `vercel --prod` from any other branch. If you are on a feature branch, the deploy flow is:
1. Commit changes on the current branch
2. Push the current branch
3. Switch to `main`
4. Merge the feature branch into `main`
5. Push `main`
6. Run `vercel --prod` (while on `main`)
7. Switch back to the previous working branch

**Shortcut**: If the user says just **"deploy"**, that means the full chain above: commit all changes, push, merge to main, push main, deploy with `vercel --prod` from main, then switch back to the working branch.

When merging to main or pushing to main, always switch back to the previous working branch immediately after. Do not stay on main.

Deploy to production with Vercel:
```bash
# MUST be on main branch
vercel --prod
```
