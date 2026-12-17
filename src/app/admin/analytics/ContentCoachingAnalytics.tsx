import { prisma } from "@/lib/prisma";

export default async function ContentCoachingAnalytics({ todayStart }: { todayStart: Date }) {
  // Include historical visits to the former 1:1 URL.
  const advisoryPages = { in: ["executive-advisory", "content-coaching"] };
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 7);
  const [periods, countries] = await Promise.all([
    Promise.all([todayStart, weekStart, undefined].map(async start => {
      const [visitors, views, clicks] = await Promise.all([
        prisma.pagePresence.groupBy({ by: ["visitorId"], where: { page: advisoryPages, ...(start ? { lastSeenAt: { gte: start } } : {}) }, _count: true }).then(rows => rows.length),
        prisma.blogView.count({ where: { slug: advisoryPages, ...(start ? { viewedAt: { gte: start } } : {}) } }),
        prisma.linkClick.count({ where: { linkId: "content-coaching-discovery", ...(start ? { clickedAt: { gte: start } } : {}) } }),
      ]);
      return { visitors, views, clicks };
    })),
    prisma.pagePresence.groupBy({ by: ["country"], where: { page: advisoryPages, country: { not: null } }, _count: { visitorId: true }, orderBy: { _count: { visitorId: "desc" } }, take: 10 }),
  ]);
  return <div className="mb-8">
    <h2 className="font-serif text-xl text-[var(--foreground)] mb-4">Executive Content Advisory</h2>
    <div className="grid gap-4 lg:grid-cols-3">
      {([['visitors', 'Unique visitors'], ['views', 'Page views'], ['clicks', 'Discovery-call clicks']] as const).map(([key, label]) => <div key={key} className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4"><p className="text-sm text-[var(--gray-600)] mb-3">{label}</p><div className="flex gap-6">{periods.map((period, i) => <div key={i}><p className="text-2xl font-bold">{period[key]}</p><p className="text-xs text-[var(--gray-600)]">{['Today', 'Week', 'All time'][i]}</p></div>)}</div></div>)}
    </div>
    <p className="text-xs text-[var(--gray-600)] mt-3">Booking clicks measure calendar opens, not confirmed appointments.</p>
    {countries.length > 0 && <div className="mt-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4"><h3 className="font-medium mb-3">Visitors by country</h3><ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{countries.map(country => <li key={country.country} className="flex justify-between gap-4 text-sm"><span>{country.country}</span><span>{country._count.visitorId}</span></li>)}</ul></div>}
  </div>;
}
