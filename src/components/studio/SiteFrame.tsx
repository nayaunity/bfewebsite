"use client";

import { usePathname } from "next/navigation";

/** Share the studio design without restyling members' published portfolios. */
export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const customPortfolio = /^\/portfolio\/(?!customize(?:\/|$))[^/]+$/.test(path);
  return <div className={path === "/" || path.startsWith("/admin") || customPortfolio ? undefined : "studio-site"}>{children}</div>;
}
