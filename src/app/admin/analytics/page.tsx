import { prisma } from "@/lib/prisma";
import { requireFullAdmin } from "@/lib/admin";
import StudioOfferAnalytics from "./StudioOfferAnalytics";
import ContentCoachingAnalytics from "./ContentCoachingAnalytics";

export const dynamic = "force-dynamic";

// Country code to name mapping
const countryNames: Record<string, string> = {
  US: "United States",
  GB: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  DE: "Germany",
  FR: "France",
  IN: "India",
  NG: "Nigeria",
  ZA: "South Africa",
  KE: "Kenya",
  GH: "Ghana",
  BR: "Brazil",
  NL: "Netherlands",
  SE: "Sweden",
  JP: "Japan",
  SG: "Singapore",
  IE: "Ireland",
  NZ: "New Zealand",
  ZW: "Zimbabwe",
  UG: "Uganda",
  TZ: "Tanzania",
  RW: "Rwanda",
  ET: "Ethiopia",
};

function getCountryName(code: string): string {
  return countryNames[code] || code;
}

// Slugs that hit /api/blog/view but aren't blog posts — non-blog pages that
// reuse the BlogView table for analytics. Exclude from blog metrics so the
// numbers reflect actual blog content.
const NON_BLOG_SLUGS = [
  "content-coaching",
  "executive-advisory",
  "brand-partnerships",
  "workshops",
  "claudecode",
  "auto-apply",
  "onboarding-review",
  "building-a-tech-audience",
  "profile-account",
  "build-your-team",
  "skool-waitlist",
  "skool-waitlist-signup",
  "skool-creators",
  "skool-creators-signup",
  "monetizable-skill-quiz",
  "monetizable-skill-quiz-complete",
  "skool-prompt-pack-1",
  "skool-life-as-a-startup",
  "skool-how-i-make-content",
  "talks-content-to-company",
  "ai-video-editor-workshop",
  "ai-video-editor-workshop-registered",
  "ai-video-editor-plugin-purchased",
  "ai-video-editor-membership-joined",
  "newspaper-waitlist",
  "newspaper-waitlist-signup",
];

// Get start of today in Denver timezone (Mountain Time)
function getTodayStartDenver(): Date {
  const now = new Date();
  // Get current time in Denver
  const denverTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Denver" }));
  // Create start of day in Denver, then convert back to UTC for database queries
  const denverMidnight = new Date(denverTime.getFullYear(), denverTime.getMonth(), denverTime.getDate());
  // Calculate the offset between Denver midnight and UTC
  const offset = denverTime.getTime() - now.getTime();
  return new Date(denverMidnight.getTime() - offset);
}

async function getAnalytics() {
  const todayStart = getTodayStartDenver();
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 7);
  const monthStart = new Date(todayStart);
  monthStart.setDate(monthStart.getDate() - 30);
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

  const [
    // Site-wide metrics
    totalUniqueVisitors,
    activeVisitors,
    todayVisitors,
    weekVisitors,
    monthVisitors,
    visitorsByPage,
    visitorsByCountry,
    // Blog metrics
    totalBlogViews,
    todayBlogViews,
    weekBlogViews,
    blogViewsByPost,
    // Link clicks
    totalLinkClicks,
    todayLinkClicks,
    weekLinkClicks,
    monthLinkClicks,
    linkClicksByLink,
    recentLinkClicks,
    // Claude Code CTA clicks (legacy - kept for links section)
    claudeCodeCtaClicks,
    // Claude Code presale metrics
    ccUniqueToday,
    ccUniqueWeek,
    ccUniqueAllTime,
    ccViewsToday,
    ccViewsWeek,
    ccViewsAllTime,
    ccCtaToday,
    ccCtaWeek,
    ccCtaAllTime,
    ccByCountry,
    // Auto Apply waitlist metrics
    aaUniqueToday,
    aaUniqueWeek,
    aaUniqueAllTime,
    aaViewsToday,
    aaViewsWeek,
    aaViewsAllTime,
    aaByCountry,
    // Building a Tech Audience presale metrics
    btaUniqueToday,
    btaUniqueWeek,
    btaUniqueAllTime,
    btaViewsToday,
    btaViewsWeek,
    btaViewsAllTime,
    btaCtaToday,
    btaCtaWeek,
    btaCtaAllTime,
    btaByCountry,
    // Account page (settings) metrics — low-signal, but tracked so the page
    // shows up in analytics like every other tracked route.
    paUniqueToday,
    paUniqueWeek,
    paUniqueAllTime,
    paViewsToday,
    paViewsWeek,
    paViewsAllTime,
    // Monetizable Skill Quiz (unlisted) metrics
    msqUniqueToday,
    msqUniqueWeek,
    msqUniqueAllTime,
    msqViewsToday,
    msqViewsWeek,
    msqViewsAllTime,
    msqCompletionsToday,
    msqCompletionsWeek,
    msqCompletionsAllTime,
    // Skool Prompt Pack #1 (unlisted) metrics
    pp1UniqueToday,
    pp1UniqueWeek,
    pp1UniqueAllTime,
    pp1ViewsToday,
    pp1ViewsWeek,
    pp1ViewsAllTime,
    // Life as a Startup (unlisted) metrics
    lasUniqueToday,
    lasUniqueWeek,
    lasUniqueAllTime,
    lasViewsToday,
    lasViewsWeek,
    lasViewsAllTime,
    // How I Make Content (unlisted) metrics
    himcUniqueToday,
    himcUniqueWeek,
    himcUniqueAllTime,
    himcViewsToday,
    himcViewsWeek,
    himcViewsAllTime,
    // Content to Company keynote metrics
    ctcUniqueToday,
    ctcUniqueWeek,
    ctcUniqueAllTime,
    ctcViewsToday,
    ctcViewsWeek,
    ctcViewsAllTime,
    aiveUniqueToday,
    aiveUniqueWeek,
    aiveUniqueAllTime,
    aiveViewsToday,
    aiveViewsWeek,
    aiveViewsAllTime,
    aiveCtaToday,
    aiveCtaWeek,
    aiveCtaAllTime,
    aiveRegToday,
    aiveRegWeek,
    aiveRegAllTime,
    aiveUpsellToday,
    aiveUpsellWeek,
    aiveUpsellAllTime,
    aivePluginCtaToday,
    aivePluginCtaWeek,
    aivePluginCtaAllTime,
    aivePluginPaidToday,
    aivePluginPaidWeek,
    aivePluginPaidAllTime,
    aiveMemberCtaToday,
    aiveMemberCtaWeek,
    aiveMemberCtaAllTime,
    aiveMemberJoinedToday,
    aiveMemberJoinedWeek,
    aiveMemberJoinedAllTime,
    aiveByCountry,
    // Job clicks
    totalJobClicks,
    todayJobClicks,
    jobClicksByCompany,
    // Activity metrics
    totalUsers,
    todayLessonCompletions,
    weekLessonCompletions,
    todayMicroWins,
    weekMicroWins,
  ] = await Promise.all([
    // Site-wide metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { lastSeenAt: { gte: fiveMinutesAgo } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { lastSeenAt: { gte: monthStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["page"],
      where: { lastSeenAt: { gte: weekStart } },
      _count: { visitorId: true },
      orderBy: { _count: { visitorId: "desc" } },
      take: 10,
    }),
    prisma.pagePresence.groupBy({
      by: ["country"],
      where: { country: { not: null } },
      _count: { visitorId: true },
      orderBy: { _count: { visitorId: "desc" } },
      take: 15,
    }),
    // Blog metrics (exclude non-blog page slugs that reuse this table)
    prisma.blogView.count({ where: { slug: { notIn: NON_BLOG_SLUGS } } }),
    prisma.blogView.count({ where: { viewedAt: { gte: todayStart }, slug: { notIn: NON_BLOG_SLUGS } } }),
    prisma.blogView.count({ where: { viewedAt: { gte: weekStart }, slug: { notIn: NON_BLOG_SLUGS } } }),
    prisma.blogView.groupBy({
      by: ["slug", "title"],
      where: { slug: { notIn: NON_BLOG_SLUGS } },
      _count: { id: true },
      orderBy: { _count: { id: "desc" } },
      take: 10,
    }),
    // Link clicks
    prisma.linkClick.count(),
    prisma.linkClick.count({ where: { clickedAt: { gte: todayStart } } }),
    prisma.linkClick.count({ where: { clickedAt: { gte: weekStart } } }),
    prisma.linkClick.count({ where: { clickedAt: { gte: monthStart } } }),
    prisma.linkClick.groupBy({
      by: ["linkId", "linkTitle"],
      _count: { id: true },
      orderBy: { _count: { id: "desc" } },
      take: 10,
    }),
    prisma.linkClick.findMany({
      orderBy: { clickedAt: "desc" },
      take: 20,
      select: {
        id: true,
        linkTitle: true,
        linkUrl: true,
        clickedAt: true,
      },
    }),
    // Claude Code CTA clicks (legacy - kept for links section)
    prisma.linkClick.count({ where: { linkId: "course-enroll-cta" } }),
    // Claude Code presale metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "claudecode", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "claudecode", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "claudecode" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "claudecode", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "claudecode", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "claudecode" } }),
    prisma.linkClick.count({ where: { linkId: "course-enroll-cta", clickedAt: { gte: todayStart } } }),
    prisma.linkClick.count({ where: { linkId: "course-enroll-cta", clickedAt: { gte: weekStart } } }),
    prisma.linkClick.count({ where: { linkId: "course-enroll-cta" } }),
    prisma.pagePresence.groupBy({
      by: ["country"],
      where: { page: "claudecode", country: { not: null } },
      _count: { visitorId: true },
      orderBy: { _count: { visitorId: "desc" } },
      take: 10,
    }),
    // Auto Apply waitlist metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "auto-apply", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "auto-apply", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "auto-apply" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "auto-apply", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "auto-apply", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "auto-apply" } }),
    prisma.pagePresence.groupBy({
      by: ["country"],
      where: { page: "auto-apply", country: { not: null } },
      _count: { visitorId: true },
      orderBy: { _count: { visitorId: "desc" } },
      take: 10,
    }),
    // Building a Tech Audience presale metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "building-a-tech-audience", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "building-a-tech-audience", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "building-a-tech-audience" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "building-a-tech-audience", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "building-a-tech-audience", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "building-a-tech-audience" } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "bta-presale-" }, clickedAt: { gte: todayStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "bta-presale-" }, clickedAt: { gte: weekStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "bta-presale-" } } }),
    prisma.pagePresence.groupBy({
      by: ["country"],
      where: { page: "building-a-tech-audience", country: { not: null } },
      _count: { visitorId: true },
      orderBy: { _count: { visitorId: "desc" } },
      take: 10,
    }),
    // Account page (settings) metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "profile-account", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "profile-account", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "profile-account" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "profile-account", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "profile-account", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "profile-account" } }),
    // Monetizable Skill Quiz (unlisted) metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "monetizable-skill-quiz", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "monetizable-skill-quiz", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "monetizable-skill-quiz" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "monetizable-skill-quiz", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "monetizable-skill-quiz", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "monetizable-skill-quiz" } }),
    prisma.blogView.count({ where: { slug: "monetizable-skill-quiz-complete", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "monetizable-skill-quiz-complete", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "monetizable-skill-quiz-complete" } }),
    // Skool Prompt Pack #1 (unlisted) metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-prompt-pack-1", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-prompt-pack-1", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-prompt-pack-1" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "skool-prompt-pack-1", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "skool-prompt-pack-1", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "skool-prompt-pack-1" } }),
    // Life as a Startup (unlisted) metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-life-as-a-startup", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-life-as-a-startup", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-life-as-a-startup" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "skool-life-as-a-startup", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "skool-life-as-a-startup", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "skool-life-as-a-startup" } }),
    // How I Make Content (unlisted) metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-how-i-make-content", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-how-i-make-content", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "skool-how-i-make-content" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "skool-how-i-make-content", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "skool-how-i-make-content", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "skool-how-i-make-content" } }),
    // Content to Company keynote metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "talks-content-to-company", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "talks-content-to-company", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "talks-content-to-company" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "talks-content-to-company", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "talks-content-to-company", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "talks-content-to-company" } }),
    // AI Video Editor Workshop (live, $147) metrics
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "ai-video-editor-workshop", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "ai-video-editor-workshop", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then(r => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "ai-video-editor-workshop" },
      _count: true,
    }).then(r => r.length),
    prisma.blogView.count({ where: { slug: "ai-video-editor-workshop", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-workshop", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-workshop" } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-workshop-register-" }, clickedAt: { gte: todayStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-workshop-register-" }, clickedAt: { gte: weekStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-workshop-register-" } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-workshop-registered", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-workshop-registered", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-workshop-registered" } }),
    prisma.linkClick.count({ where: { linkId: "aive-community-upsell", clickedAt: { gte: todayStart } } }),
    prisma.linkClick.count({ where: { linkId: "aive-community-upsell", clickedAt: { gte: weekStart } } }),
    prisma.linkClick.count({ where: { linkId: "aive-community-upsell" } }),
    // $97 plugin (sales page buy clicks + paid thank-you views)
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-plugin-buy-" }, clickedAt: { gte: todayStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-plugin-buy-" }, clickedAt: { gte: weekStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-plugin-buy-" } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-plugin-purchased", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-plugin-purchased", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-plugin-purchased" } }),
    // $99/month membership from the sales page card
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-membership-join-" }, clickedAt: { gte: todayStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-membership-join-" }, clickedAt: { gte: weekStart } } }),
    prisma.linkClick.count({ where: { linkId: { startsWith: "aive-membership-join-" } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-membership-joined", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-membership-joined", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "ai-video-editor-membership-joined" } }),
    prisma.pagePresence.groupBy({
      by: ["country"],
      where: { page: "ai-video-editor-workshop", country: { not: null } },
      _count: { visitorId: true },
      orderBy: { _count: { visitorId: "desc" } },
      take: 10,
    }),
    // Job clicks
    prisma.jobClick.count(),
    prisma.jobClick.count({ where: { clickedAt: { gte: todayStart } } }),
    prisma.jobClick.groupBy({
      by: ["company"],
      _count: { id: true },
      orderBy: { _count: { id: "desc" } },
      take: 10,
    }),
    // Activity metrics
    prisma.user.count(),
    prisma.lessonProgress.count({
      where: { completed: true, completedAt: { gte: todayStart } },
    }),
    prisma.lessonProgress.count({
      where: { completed: true, completedAt: { gte: weekStart } },
    }),
    prisma.microWin.count({
      where: { status: "approved", createdAt: { gte: todayStart } },
    }),
    prisma.microWin.count({
      where: { status: "approved", createdAt: { gte: weekStart } },
    }),
  ]);

  // Abandoned Stripe checkouts for the AI Video Editor offers, written by the
  // webhook on checkout.session.expired. Newest first, last 60.
  const aiveAbandonedRows = await prisma.abandonedCheckout.findMany({
    orderBy: { expiredAt: "desc" },
    take: 60,
  });
  const aiveAbandonedAllTime = await prisma.abandonedCheckout.count();
  const aiveAbandonedWithEmail = await prisma.abandonedCheckout.count({ where: { email: { not: null } } });
  const aiveAbandonedRecovered = await prisma.abandonedCheckout.count({ where: { recoveredAt: { not: null } } });

  // Personal Newspaper waitlist metrics
  const [
    npUniqueToday,
    npUniqueWeek,
    npUniqueAllTime,
    npViewsToday,
    npViewsWeek,
    npViewsAllTime,
    npSignupsToday,
    npSignupsWeek,
    npSignupsAllTime,
    npSignupsByInterest,
    npByCountry,
  ] = await Promise.all([
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "newspaper-waitlist", lastSeenAt: { gte: todayStart } },
      _count: true,
    }).then((r) => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "newspaper-waitlist", lastSeenAt: { gte: weekStart } },
      _count: true,
    }).then((r) => r.length),
    prisma.pagePresence.groupBy({
      by: ["visitorId"],
      where: { page: "newspaper-waitlist" },
      _count: true,
    }).then((r) => r.length),
    prisma.blogView.count({ where: { slug: "newspaper-waitlist", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "newspaper-waitlist", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "newspaper-waitlist" } }),
    prisma.blogView.count({ where: { slug: "newspaper-waitlist-signup", viewedAt: { gte: todayStart } } }),
    prisma.blogView.count({ where: { slug: "newspaper-waitlist-signup", viewedAt: { gte: weekStart } } }),
    prisma.blogView.count({ where: { slug: "newspaper-waitlist-signup" } }),
    prisma.blogView.groupBy({
      by: ["title"],
      where: { slug: "newspaper-waitlist-signup" },
      _count: { id: true },
      orderBy: { _count: { id: "desc" } },
      take: 5,
    }),
    prisma.pagePresence.groupBy({
      by: ["country"],
      where: { page: "newspaper-waitlist", country: { not: null } },
      _count: { visitorId: true },
      orderBy: { _count: { visitorId: "desc" } },
      take: 10,
    }),
  ]);

  return {
    site: {
      totalVisitors: totalUniqueVisitors,
      activeNow: activeVisitors,
      today: todayVisitors,
      week: weekVisitors,
      month: monthVisitors,
      byPage: visitorsByPage.map((p) => ({
        page: p.page,
        visitors: p._count.visitorId,
      })),
      byCountry: visitorsByCountry
        .filter((c) => c.country)
        .map((c) => ({
          country: c.country as string,
          countryName: getCountryName(c.country as string),
          visitors: c._count.visitorId,
        })),
    },
    blog: {
      total: totalBlogViews,
      today: todayBlogViews,
      week: weekBlogViews,
      byPost: blogViewsByPost.map((v) => ({
        slug: v.slug,
        title: v.title,
        views: v._count.id,
      })),
    },
    links: {
      total: totalLinkClicks,
      today: todayLinkClicks,
      week: weekLinkClicks,
      month: monthLinkClicks,
      byLink: linkClicksByLink.map((c) => ({
        linkId: c.linkId,
        linkTitle: c.linkTitle,
        clicks: c._count.id,
      })),
      recent: recentLinkClicks,
      claudeCodeCta: claudeCodeCtaClicks,
    },
    jobs: {
      total: totalJobClicks,
      today: todayJobClicks,
      byCompany: jobClicksByCompany.map((c) => ({
        company: c.company,
        clicks: c._count.id,
      })),
    },
    activity: {
      totalUsers,
      lessonCompletionsToday: todayLessonCompletions,
      lessonCompletionsWeek: weekLessonCompletions,
      microWinsToday: todayMicroWins,
      microWinsWeek: weekMicroWins,
    },
    claudeCode: {
      uniqueToday: ccUniqueToday,
      uniqueWeek: ccUniqueWeek,
      uniqueAllTime: ccUniqueAllTime,
      viewsToday: ccViewsToday,
      viewsWeek: ccViewsWeek,
      viewsAllTime: ccViewsAllTime,
      ctaToday: ccCtaToday,
      ctaWeek: ccCtaWeek,
      ctaAllTime: ccCtaAllTime,
      conversionRate: ccUniqueAllTime > 0 ? Math.round((ccCtaAllTime / ccUniqueAllTime) * 100) : 0,
      byCountry: ccByCountry
        .filter((c) => c.country)
        .map((c) => ({
          country: c.country as string,
          countryName: getCountryName(c.country as string),
          visitors: c._count.visitorId,
        })),
    },
    newspaperWaitlist: {
      uniqueToday: npUniqueToday,
      uniqueWeek: npUniqueWeek,
      uniqueAllTime: npUniqueAllTime,
      viewsToday: npViewsToday,
      viewsWeek: npViewsWeek,
      viewsAllTime: npViewsAllTime,
      signupsToday: npSignupsToday,
      signupsWeek: npSignupsWeek,
      signupsAllTime: npSignupsAllTime,
      signupRate:
        npUniqueAllTime > 0
          ? Math.round((npSignupsAllTime / npUniqueAllTime) * 100)
          : 0,
      byInterest: npSignupsByInterest.map((row) => ({
        interest: (row.title || "Newspaper Signup: unknown").replace(
          "Newspaper Signup: ",
          ""
        ),
        signups: row._count.id,
      })),
      byCountry: npByCountry
        .filter((c) => c.country)
        .map((c) => ({
          country: c.country as string,
          countryName: getCountryName(c.country as string),
          visitors: c._count.visitorId,
        })),
    },
    autoApply: {
      uniqueToday: aaUniqueToday,
      uniqueWeek: aaUniqueWeek,
      uniqueAllTime: aaUniqueAllTime,
      viewsToday: aaViewsToday,
      viewsWeek: aaViewsWeek,
      viewsAllTime: aaViewsAllTime,
      byCountry: aaByCountry
        .filter((c) => c.country)
        .map((c) => ({
          country: c.country as string,
          countryName: getCountryName(c.country as string),
          visitors: c._count.visitorId,
        })),
    },
    btaPresale: {
      uniqueToday: btaUniqueToday,
      uniqueWeek: btaUniqueWeek,
      uniqueAllTime: btaUniqueAllTime,
      viewsToday: btaViewsToday,
      viewsWeek: btaViewsWeek,
      viewsAllTime: btaViewsAllTime,
      ctaToday: btaCtaToday,
      ctaWeek: btaCtaWeek,
      ctaAllTime: btaCtaAllTime,
      conversionRate: btaUniqueAllTime > 0 ? Math.round((btaCtaAllTime / btaUniqueAllTime) * 100) : 0,
      byCountry: btaByCountry
        .filter((c) => c.country)
        .map((c) => ({
          country: c.country as string,
          countryName: getCountryName(c.country as string),
          visitors: c._count.visitorId,
        })),
    },
    profileAccount: {
      uniqueToday: paUniqueToday,
      uniqueWeek: paUniqueWeek,
      uniqueAllTime: paUniqueAllTime,
      viewsToday: paViewsToday,
      viewsWeek: paViewsWeek,
      viewsAllTime: paViewsAllTime,
    },
    skillQuiz: {
      uniqueToday: msqUniqueToday,
      uniqueWeek: msqUniqueWeek,
      uniqueAllTime: msqUniqueAllTime,
      viewsToday: msqViewsToday,
      viewsWeek: msqViewsWeek,
      viewsAllTime: msqViewsAllTime,
      completionsToday: msqCompletionsToday,
      completionsWeek: msqCompletionsWeek,
      completionsAllTime: msqCompletionsAllTime,
    },
    promptPack1: {
      uniqueToday: pp1UniqueToday,
      uniqueWeek: pp1UniqueWeek,
      uniqueAllTime: pp1UniqueAllTime,
      viewsToday: pp1ViewsToday,
      viewsWeek: pp1ViewsWeek,
      viewsAllTime: pp1ViewsAllTime,
    },
    lifeStartup: {
      uniqueToday: lasUniqueToday,
      uniqueWeek: lasUniqueWeek,
      uniqueAllTime: lasUniqueAllTime,
      viewsToday: lasViewsToday,
      viewsWeek: lasViewsWeek,
      viewsAllTime: lasViewsAllTime,
    },
    howIMakeContent: {
      uniqueToday: himcUniqueToday,
      uniqueWeek: himcUniqueWeek,
      uniqueAllTime: himcUniqueAllTime,
      viewsToday: himcViewsToday,
      viewsWeek: himcViewsWeek,
      viewsAllTime: himcViewsAllTime,
    },
    contentToCompany: {
      uniqueToday: ctcUniqueToday,
      uniqueWeek: ctcUniqueWeek,
      uniqueAllTime: ctcUniqueAllTime,
      viewsToday: ctcViewsToday,
      viewsWeek: ctcViewsWeek,
      viewsAllTime: ctcViewsAllTime,
    },
    aiveWorkshop: {
      uniqueToday: aiveUniqueToday,
      uniqueWeek: aiveUniqueWeek,
      uniqueAllTime: aiveUniqueAllTime,
      viewsToday: aiveViewsToday,
      viewsWeek: aiveViewsWeek,
      viewsAllTime: aiveViewsAllTime,
      ctaToday: aiveCtaToday,
      ctaWeek: aiveCtaWeek,
      ctaAllTime: aiveCtaAllTime,
      registrationsToday: aiveRegToday,
      registrationsWeek: aiveRegWeek,
      registrationsAllTime: aiveRegAllTime,
      upsellToday: aiveUpsellToday,
      upsellWeek: aiveUpsellWeek,
      upsellAllTime: aiveUpsellAllTime,
      pluginCtaToday: aivePluginCtaToday,
      pluginCtaWeek: aivePluginCtaWeek,
      pluginCtaAllTime: aivePluginCtaAllTime,
      pluginPaidToday: aivePluginPaidToday,
      pluginPaidWeek: aivePluginPaidWeek,
      pluginPaidAllTime: aivePluginPaidAllTime,
      memberCtaToday: aiveMemberCtaToday,
      memberCtaWeek: aiveMemberCtaWeek,
      memberCtaAllTime: aiveMemberCtaAllTime,
      memberJoinedToday: aiveMemberJoinedToday,
      memberJoinedWeek: aiveMemberJoinedWeek,
      memberJoinedAllTime: aiveMemberJoinedAllTime,
      abandonedAllTime: aiveAbandonedAllTime,
      abandonedWithEmail: aiveAbandonedWithEmail,
      abandonedRecovered: aiveAbandonedRecovered,
      abandoned: aiveAbandonedRows.map((r) => ({
        id: r.id,
        product: r.product,
        source: r.source,
        amount: r.amountCents != null ? `$${(r.amountCents / 100).toFixed(r.amountCents % 100 === 0 ? 0 : 2)}` : "",
        email: r.email,
        name: r.name,
        promoConsent: r.promoConsent,
        recoveryUrl: r.recoveryUrl,
        recoveryLive: r.recoveryExpiresAt ? r.recoveryExpiresAt.getTime() > Date.now() : false,
        startedAt: r.startedAt.toISOString(),
        expiredAt: r.expiredAt.toISOString(),
        recovered: r.recoveredAt != null,
      })),
      ctaRate:
        aiveUniqueAllTime > 0
          ? Math.round(((aiveCtaAllTime + aivePluginCtaAllTime + aiveMemberCtaAllTime) / aiveUniqueAllTime) * 100)
          : 0,
      conversionRate:
        aiveUniqueAllTime > 0
          ? Math.round(((aiveRegAllTime + aivePluginPaidAllTime + aiveMemberJoinedAllTime) / aiveUniqueAllTime) * 1000) / 10
          : 0,
      byCountry: aiveByCountry
        .filter((c) => c.country)
        .map((c) => ({
          country: c.country as string,
          countryName: getCountryName(c.country as string),
          visitors: c._count.visitorId,
        })),
    },
  };
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { timeZone: "America/Denver" });
}

export default async function AnalyticsPage() {
  await requireFullAdmin();
  const analytics = await getAnalytics();

  return (
    <div className="pb-20 lg:pb-0">
      <div className="mb-8">
        <h1 className="font-serif text-3xl md:text-4xl text-[var(--foreground)]">
          Analytics
        </h1>
        <p className="mt-2 text-[var(--gray-600)]">
          Site-wide analytics, audience demographics, and engagement metrics
          <span className="ml-2 text-xs bg-[var(--gray-100)] px-2 py-1 rounded-full">Mountain Time</span>
        </p>
      </div>

      <ContentCoachingAnalytics todayStart={getTodayStartDenver()} />
      <StudioOfferAnalytics todayStart={getTodayStartDenver()} slug="brand-partnerships" title="Brand Partnerships" />
      <StudioOfferAnalytics todayStart={getTodayStartDenver()} slug="workshops" title="Agency & VC Workshops" />

      {/* Site Visitors Overview */}
      <div className="mb-8">
        <h2 className="font-serif text-xl text-[var(--foreground)] mb-4">
          Site Visitors
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-[var(--card-bg)] border-2 border-[var(--accent)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Active Now</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.site.activeNow}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Today</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.site.today}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">This Week</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.site.week}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">This Month</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.site.month}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">All Time</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.site.totalVisitors}
            </p>
          </div>
        </div>
      </div>

      {/* Claude Code Presale */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Claude Code Presale
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--cta-bg)] text-white">
            PRESALE
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">CTA Clicks</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.ctaToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.ctaWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.claudeCode.ctaAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[var(--cta-bg)]/10 border border-[var(--accent)]/40 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]">Conversion Rate</p>
              <p className="text-xs text-[var(--gray-600)] mt-0.5">CTA clicks / unique visitors</p>
            </div>
            <p className="text-3xl font-bold text-[var(--foreground)]">
              {analytics.claudeCode.conversionRate}%
            </p>
          </div>
          {analytics.claudeCode.byCountry.length > 0 && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--card-border)]">
                <h3 className="font-semibold text-sm text-[var(--foreground)]">Presale Visitors by Country</h3>
              </div>
              <div className="divide-y divide-[var(--card-border)] max-h-48 overflow-y-auto">
                {analytics.claudeCode.byCountry.map((country, index) => (
                  <div key={country.country} className="px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs text-[var(--gray-600)]">
                        {index + 1}
                      </span>
                      <span className="truncate text-sm text-[var(--foreground)]">{country.countryName}</span>
                    </div>
                    <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">{country.visitors}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Building a Tech Audience Presale */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Building a Tech Audience Presale
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--cta-bg)] text-white">
            PRESALE
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Tier CTA Clicks</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.ctaToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.ctaWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.btaPresale.ctaAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[var(--cta-bg)]/10 border border-[var(--accent)]/40 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]">Conversion Rate</p>
              <p className="text-xs text-[var(--gray-600)] mt-0.5">Tier CTA clicks / unique visitors</p>
            </div>
            <p className="text-3xl font-bold text-[var(--foreground)]">
              {analytics.btaPresale.conversionRate}%
            </p>
          </div>
          {analytics.btaPresale.byCountry.length > 0 && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--card-border)]">
                <h3 className="font-semibold text-sm text-[var(--foreground)]">Presale Visitors by Country</h3>
              </div>
              <div className="divide-y divide-[var(--card-border)] max-h-48 overflow-y-auto">
                {analytics.btaPresale.byCountry.map((country, index) => (
                  <div key={country.country} className="px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs text-[var(--gray-600)]">
                        {index + 1}
                      </span>
                      <span className="truncate text-sm text-[var(--foreground)]">{country.countryName}</span>
                    </div>
                    <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">{country.visitors}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Account page (/profile/account) */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Account Page
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)]">
            /profile/account
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.profileAccount.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.profileAccount.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.profileAccount.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.profileAccount.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.profileAccount.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.profileAccount.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monetizable Skill Quiz (unlisted) */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            PHASE Path Quiz
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)]">
            /monetizable-skill-quiz · unlisted
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Quiz Completions</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.completionsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.completionsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.skillQuiz.completionsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skool Prompt Pack #1 (unlisted) */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Content Intelligence Prompt Pack
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)]">
            /skool/prompt-pack-1-content-creation-workflow · unlisted
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.promptPack1.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.promptPack1.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.promptPack1.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.promptPack1.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.promptPack1.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.promptPack1.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Life as a Startup (unlisted) */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Life as a Startup Tutorial
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)]">
            /skool/life-as-a-startup-data-system · unlisted
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.lifeStartup.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.lifeStartup.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.lifeStartup.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.lifeStartup.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.lifeStartup.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.lifeStartup.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How I Make Content (unlisted) */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            How I Make Content Q&amp;A
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)]">
            /skool/how-i-make-content · unlisted
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.howIMakeContent.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.howIMakeContent.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.howIMakeContent.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.howIMakeContent.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.howIMakeContent.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.howIMakeContent.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content to Company keynote */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Content to Company Keynote
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)]">
            /talks/content-to-company
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.contentToCompany.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.contentToCompany.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.contentToCompany.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.contentToCompany.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.contentToCompany.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.contentToCompany.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Video Editor offer page: $97 plugin, $147 workshop, $99/mo membership */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            AI Video Editor Offers
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--cta-bg)] text-white">
            $97 PLUGIN · $147 WORKSHOP OCT 24 · $99/MO
          </span>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)]">
            /ai-video-editor-workshop
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Workshop Clicks ($147)</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.ctaToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.ctaWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.ctaAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Workshop Paid ($147)</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.registrationsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.registrationsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.aiveWorkshop.registrationsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
          {[
            { label: "Plugin Clicks ($97)", today: analytics.aiveWorkshop.pluginCtaToday, week: analytics.aiveWorkshop.pluginCtaWeek, all: analytics.aiveWorkshop.pluginCtaAllTime },
            { label: "Plugin Paid ($97)", today: analytics.aiveWorkshop.pluginPaidToday, week: analytics.aiveWorkshop.pluginPaidWeek, all: analytics.aiveWorkshop.pluginPaidAllTime },
            { label: "Membership Clicks ($99/mo)", today: analytics.aiveWorkshop.memberCtaToday, week: analytics.aiveWorkshop.memberCtaWeek, all: analytics.aiveWorkshop.memberCtaAllTime },
            { label: "Membership Joined (page card)", today: analytics.aiveWorkshop.memberJoinedToday, week: analytics.aiveWorkshop.memberJoinedWeek, all: analytics.aiveWorkshop.memberJoinedAllTime },
          ].map((card) => (
            <div key={card.label} className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
              <p className="text-sm font-medium text-[var(--gray-600)] mb-3">{card.label}</p>
              <div className="flex gap-4">
                <div>
                  <p className="text-2xl font-bold text-[var(--foreground)]">{card.today}</p>
                  <p className="text-xs text-[var(--gray-600)]">Today</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--foreground)]">{card.week}</p>
                  <p className="text-xs text-[var(--gray-600)]">Week</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--foreground)]">{card.all}</p>
                  <p className="text-xs text-[var(--gray-600)]">All Time</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="bg-[var(--cta-bg)]/10 border border-[var(--accent)]/40 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]">Click Rate</p>
              <p className="text-xs text-[var(--gray-600)] mt-0.5">All buy clicks / unique visitors</p>
            </div>
            <p className="text-3xl font-bold text-[var(--foreground)]">
              {analytics.aiveWorkshop.ctaRate}%
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]">Disgustingly Paid upsell clicks</p>
              <p className="text-xs text-[var(--gray-600)] mt-0.5">today {analytics.aiveWorkshop.upsellToday} · week {analytics.aiveWorkshop.upsellWeek} · members list in /admin/community-members</p>
            </div>
            <p className="text-3xl font-bold text-[var(--foreground)]">
              {analytics.aiveWorkshop.upsellAllTime}
            </p>
          </div>
          <div className="bg-[var(--cta-bg)]/10 border border-[var(--accent)]/40 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]">Paid Conversion</p>
              <p className="text-xs text-[var(--gray-600)] mt-0.5">All paid thank-you views / unique visitors</p>
            </div>
            <p className="text-3xl font-bold text-[var(--foreground)]">
              {analytics.aiveWorkshop.conversionRate}%
            </p>
          </div>
          {analytics.aiveWorkshop.byCountry.length > 0 && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--card-border)]">
                <h3 className="font-semibold text-sm text-[var(--foreground)]">Visitors by Country</h3>
              </div>
              <div className="divide-y divide-[var(--card-border)] max-h-48 overflow-y-auto">
                {analytics.aiveWorkshop.byCountry.map((country, index) => (
                  <div key={country.country} className="px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs text-[var(--gray-600)]">
                        {index + 1}
                      </span>
                      <span className="truncate text-sm text-[var(--foreground)]">{country.countryName}</span>
                    </div>
                    <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">{country.visitors}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Abandoned checkouts: Stripe sessions that expired unpaid */}
        <div className="mt-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--card-border)] flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="font-semibold text-sm text-[var(--foreground)]">Abandoned checkouts</h3>
              <p className="text-xs text-[var(--gray-600)] mt-0.5">
                Stripe sessions that expired unpaid (24h after start). Email appears only when the buyer ticked the promo-consent box. Recovery links work for 30 days.
              </p>
            </div>
            <div className="flex gap-4 text-xs text-[var(--gray-600)]">
              <span><strong className="text-[var(--foreground)]">{analytics.aiveWorkshop.abandonedAllTime}</strong> abandoned</span>
              <span><strong className="text-[var(--foreground)]">{analytics.aiveWorkshop.abandonedWithEmail}</strong> with email</span>
              <span><strong className="text-[var(--foreground)]">{analytics.aiveWorkshop.abandonedRecovered}</strong> recovered</span>
            </div>
          </div>
          {analytics.aiveWorkshop.abandoned.length === 0 ? (
            <p className="px-4 py-6 text-sm text-[var(--gray-600)]">No expired sessions recorded yet. Sessions expire 24 hours after a buyer opens checkout.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[var(--gray-50)] text-xs text-[var(--gray-600)]">
                  <tr>
                    <th className="text-left px-4 py-2 font-medium">Started</th>
                    <th className="text-left px-4 py-2 font-medium">Offer</th>
                    <th className="text-left px-4 py-2 font-medium">Buyer</th>
                    <th className="text-left px-4 py-2 font-medium">Promo consent</th>
                    <th className="text-left px-4 py-2 font-medium">Recovery</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--card-border)]">
                  {analytics.aiveWorkshop.abandoned.map((row) => (
                    <tr key={row.id} className={row.recovered ? "bg-[var(--accent-green-bg)]" : ""}>
                      <td className="px-4 py-2 whitespace-nowrap text-[var(--gray-600)]">
                        {new Date(row.startedAt).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-[var(--foreground)]">
                        {row.product.replace("ai-video-editor-", "")} {row.amount && <span className="text-[var(--gray-600)]">{row.amount}</span>}
                        {row.source && <span className="block text-xs text-[var(--gray-600)]">{row.source.replace("ai-video-editor-", "")}</span>}
                      </td>
                      <td className="px-4 py-2 text-[var(--foreground)]">
                        {row.email ? (
                          <>
                            {row.email}
                            {row.name && <span className="block text-xs text-[var(--gray-600)]">{row.name}</span>}
                          </>
                        ) : (
                          <span className="text-[var(--gray-400)]">no email captured</span>
                        )}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-[var(--gray-600)]">{row.promoConsent ?? "not shown"}</td>
                      <td className="px-4 py-2 whitespace-nowrap">
                        {row.recovered ? (
                          <span className="text-xs font-medium text-[var(--accent)]">Paid via recovery</span>
                        ) : row.recoveryUrl && row.recoveryLive ? (
                          <a href={row.recoveryUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-[var(--accent)] underline">Recovery link</a>
                        ) : (
                          <span className="text-xs text-[var(--gray-400)]">expired</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Personal Newspaper Waitlist */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Personal Newspaper Waitlist
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--cta-bg)]/10 text-[var(--accent)]">
            WAITLIST
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">
              Signups ({analytics.newspaperWaitlist.signupRate}% of visitors)
            </p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.signupsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.signupsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.newspaperWaitlist.signupsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {analytics.newspaperWaitlist.byInterest.length > 0 && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--card-border)]">
                <h3 className="font-semibold text-sm text-[var(--foreground)]">What Signups Want</h3>
              </div>
              <div className="divide-y divide-[var(--card-border)]">
                {analytics.newspaperWaitlist.byInterest.map((row) => (
                  <div key={row.interest} className="px-4 py-2 flex items-center justify-between gap-2">
                    <span className="truncate text-sm text-[var(--foreground)]">{row.interest}</span>
                    <span className="flex-shrink-0 text-sm font-semibold text-[var(--foreground)]">{row.signups}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {analytics.newspaperWaitlist.byCountry.length > 0 && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--card-border)]">
                <h3 className="font-semibold text-sm text-[var(--foreground)]">Waitlist Visitors by Country</h3>
              </div>
              <div className="divide-y divide-[var(--card-border)] max-h-48 overflow-y-auto">
                {analytics.newspaperWaitlist.byCountry.map((country, index) => (
                  <div key={country.country} className="px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs text-[var(--gray-600)]">
                        {index + 1}
                      </span>
                      <span className="truncate text-sm text-[var(--foreground)]">{country.countryName}</span>
                    </div>
                    <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">{country.visitors}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Auto Apply Waitlist */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            Auto Apply Waitlist
          </h2>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--cta-bg)]/10 text-[var(--accent)]">
            BETA
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Unique Visitors</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.autoApply.uniqueToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.autoApply.uniqueWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.autoApply.uniqueAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm font-medium text-[var(--gray-600)] mb-3">Page Views</p>
            <div className="flex gap-4">
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.autoApply.viewsToday}</p>
                <p className="text-xs text-[var(--gray-600)]">Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.autoApply.viewsWeek}</p>
                <p className="text-xs text-[var(--gray-600)]">Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--foreground)]">{analytics.autoApply.viewsAllTime}</p>
                <p className="text-xs text-[var(--gray-600)]">All Time</p>
              </div>
            </div>
          </div>
        </div>
        {analytics.autoApply.byCountry.length > 0 && (
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden max-w-md">
            <div className="px-4 py-3 border-b border-[var(--card-border)]">
              <h3 className="font-semibold text-sm text-[var(--foreground)]">Waitlist Visitors by Country</h3>
            </div>
            <div className="divide-y divide-[var(--card-border)] max-h-48 overflow-y-auto">
              {analytics.autoApply.byCountry.map((country, index) => (
                <div key={country.country} className="px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs text-[var(--gray-600)]">
                      {index + 1}
                    </span>
                    <span className="truncate text-sm text-[var(--foreground)]">{country.countryName}</span>
                  </div>
                  <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">{country.visitors}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Audience & Activity Row */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Audience by Country */}
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--card-border)]">
            <h3 className="font-semibold text-[var(--foreground)]">
              Audience by Country
            </h3>
            <p className="text-xs text-[var(--gray-600)] mt-0.5">Unique visitors</p>
          </div>
          <div className="divide-y divide-[var(--card-border)] max-h-80 overflow-y-auto">
            {analytics.site.byCountry.length === 0 ? (
              <p className="px-4 py-8 text-center text-[var(--gray-600)]">
                No country data yet
              </p>
            ) : (
              analytics.site.byCountry.map((country, index) => (
                <div
                  key={country.country}
                  className="px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs font-medium text-[var(--gray-600)]">
                      {index + 1}
                    </span>
                    <span className="truncate text-sm text-[var(--foreground)]">
                      {country.countryName}
                    </span>
                  </div>
                  <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">
                    {country.visitors}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Traffic by Page */}
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--card-border)]">
            <h3 className="font-semibold text-[var(--foreground)]">
              Traffic by Page (7 days)
            </h3>
            <p className="text-xs text-[var(--gray-600)] mt-0.5">Unique visitors per page</p>
          </div>
          <div className="divide-y divide-[var(--card-border)] max-h-80 overflow-y-auto">
            {analytics.site.byPage.length === 0 ? (
              <p className="px-4 py-8 text-center text-[var(--gray-600)]">
                No page data yet
              </p>
            ) : (
              analytics.site.byPage.map((page, index) => (
                <div
                  key={page.page}
                  className="px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs font-medium text-[var(--gray-600)]">
                      {index + 1}
                    </span>
                    <span className="truncate text-sm text-[var(--foreground)]">
                      /{page.page}
                    </span>
                  </div>
                  <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">
                    {page.visitors}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Community Activity */}
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--card-border)]">
            <h3 className="font-semibold text-[var(--foreground)]">
              Community Activity
            </h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-[var(--gray-600)]">Registered Users</span>
              <span className="text-lg font-bold text-[var(--foreground)]">{analytics.activity.totalUsers}</span>
            </div>
            <div className="border-t border-[var(--card-border)] pt-4">
              <p className="text-xs text-[var(--gray-600)] mb-2">Lesson Completions</p>
              <div className="flex gap-4">
                <div>
                  <p className="text-lg font-bold text-[var(--foreground)]">{analytics.activity.lessonCompletionsToday}</p>
                  <p className="text-xs text-[var(--gray-600)]">Today</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[var(--foreground)]">{analytics.activity.lessonCompletionsWeek}</p>
                  <p className="text-xs text-[var(--gray-600)]">This Week</p>
                </div>
              </div>
            </div>
            <div className="border-t border-[var(--card-border)] pt-4">
              <p className="text-xs text-[var(--gray-600)] mb-2">Micro Wins Shared</p>
              <div className="flex gap-4">
                <div>
                  <p className="text-lg font-bold text-[var(--foreground)]">{analytics.activity.microWinsToday}</p>
                  <p className="text-xs text-[var(--gray-600)]">Today</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[var(--foreground)]">{analytics.activity.microWinsWeek}</p>
                  <p className="text-xs text-[var(--gray-600)]">This Week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Stats */}
      <div className="mb-8">
        <h2 className="font-serif text-xl text-[var(--foreground)] mb-4">
          Blog Views
        </h2>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Total Views</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.blog.total}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Today</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.blog.today}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">This Week</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.blog.week}
            </p>
          </div>
        </div>
        {analytics.blog.byPost.length > 0 && (
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[var(--card-border)]">
              <h3 className="font-semibold text-[var(--foreground)]">
                Top Blog Posts
              </h3>
              <p className="text-xs text-[var(--gray-600)] mt-0.5">Total views (includes repeat visits)</p>
            </div>
            <div className="divide-y divide-[var(--card-border)]">
              {analytics.blog.byPost.map((post, index) => (
                <div
                  key={post.slug}
                  className="px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs font-medium text-[var(--gray-600)]">
                      {index + 1}
                    </span>
                    <span className="truncate text-sm text-[var(--foreground)]">
                      {post.title}
                    </span>
                  </div>
                  <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">
                    {post.views}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Link Click Stats */}
      <div className="mb-8">
        <h2 className="font-serif text-xl text-[var(--foreground)] mb-4">
          Link Clicks
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Total</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.links.total}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Today</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.links.today}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">This Week</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.links.week}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">This Month</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.links.month}
            </p>
          </div>
        </div>
        <div className="mt-4 bg-[var(--cta-bg)]/10 border border-[var(--accent)]/40 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">Claude Code CTA</p>
            <p className="text-xs text-[var(--gray-600)] mt-0.5">Course enrollment button</p>
          </div>
          <p className="text-3xl font-bold text-[var(--foreground)]">
            {analytics.links.claudeCodeCta}
          </p>
        </div>
      </div>

      {/* Job Click Stats */}
      <div className="mb-8">
        <h2 className="font-serif text-xl text-[var(--foreground)] mb-4">
          Job Clicks
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Total</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.jobs.total}
            </p>
          </div>
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
            <p className="text-sm text-[var(--gray-600)]">Today</p>
            <p className="text-3xl font-bold text-[var(--foreground)] mt-1">
              {analytics.jobs.today}
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Links */}
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--card-border)]">
            <h3 className="font-semibold text-[var(--foreground)]">
              Top Links
            </h3>
            <p className="text-xs text-[var(--gray-600)] mt-0.5">Total clicks</p>
          </div>
          <div className="divide-y divide-[var(--card-border)]">
            {analytics.links.byLink.length === 0 ? (
              <p className="px-4 py-8 text-center text-[var(--gray-600)]">
                No link clicks yet
              </p>
            ) : (
              analytics.links.byLink.map((link, index) => (
                <div
                  key={link.linkId}
                  className="px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs font-medium text-[var(--gray-600)]">
                      {index + 1}
                    </span>
                    <span className="truncate text-sm text-[var(--foreground)]">
                      {link.linkTitle}
                    </span>
                  </div>
                  <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">
                    {link.clicks}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Companies (Job Clicks) */}
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--card-border)]">
            <h3 className="font-semibold text-[var(--foreground)]">
              Top Companies (Job Clicks)
            </h3>
            <p className="text-xs text-[var(--gray-600)] mt-0.5">Total clicks</p>
          </div>
          <div className="divide-y divide-[var(--card-border)]">
            {analytics.jobs.byCompany.length === 0 ? (
              <p className="px-4 py-8 text-center text-[var(--gray-600)]">
                No job clicks yet
              </p>
            ) : (
              analytics.jobs.byCompany.map((company, index) => (
                <div
                  key={company.company}
                  className="px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--gray-100)] flex items-center justify-center text-xs font-medium text-[var(--gray-600)]">
                      {index + 1}
                    </span>
                    <span className="truncate text-sm text-[var(--foreground)]">
                      {company.company}
                    </span>
                  </div>
                  <span className="flex-shrink-0 ml-2 text-sm font-semibold text-[var(--foreground)]">
                    {company.clicks}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Link Clicks */}
      <div className="mt-8 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--card-border)]">
          <h3 className="font-semibold text-[var(--foreground)]">
            Recent Link Clicks
          </h3>
        </div>
        <div className="divide-y divide-[var(--card-border)] max-h-96 overflow-y-auto">
          {analytics.links.recent.length === 0 ? (
            <p className="px-4 py-8 text-center text-[var(--gray-600)]">
              No recent clicks
            </p>
          ) : (
            analytics.links.recent.map((click) => (
              <div key={click.id} className="px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--foreground)] truncate">
                    {click.linkTitle}
                  </span>
                  <span className="text-xs text-[var(--gray-600)] flex-shrink-0 ml-2">
                    {formatTimeAgo(new Date(click.clickedAt))}
                  </span>
                </div>
                <p className="text-xs text-[var(--gray-600)] truncate mt-1">
                  {click.linkUrl}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
