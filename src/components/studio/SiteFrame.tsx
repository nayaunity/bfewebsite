"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type MouseEvent } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SiteChromeContext } from "./SiteChromeContext";
import { hasSharedNavigation, internalPageHref } from "./navigation";

/** Share the studio design without restyling members' published portfolios. */
export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const pendingTop = useRef<string | null>(null);
  const customPortfolio = /^\/portfolio\/(?!customize(?:\/|$))[^/]+$/.test(path);
  const shared = hasSharedNavigation(path);
  const pageClass = path === "/" ? "site-home-route" : path.startsWith("/admin") || customPortfolio ? undefined : "studio-site";

  useLayoutEffect(() => {
    // A persistent shell can make Next's scroll heuristic keep an old offset.
    // Only reset explicit page-link clicks; Back keeps its saved scroll position.
    if (pendingTop.current === path) {
      pendingTop.current = null;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [path]);

  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self") || anchor.rel.split(" ").includes("external")) return;
    const href = internalPageHref(anchor.href, window.location.href);
    if (!href) return;
    const url = new URL(href, window.location.href);
    // Native in-page anchors preserve focus, history and reduced-motion settings.
    if (url.pathname === path && url.search === window.location.search && url.hash && anchor.origin === window.location.origin) return;
    event.preventDefault();
    event.currentTarget.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach(dialog => dialog.close());
    pendingTop.current = url.hash ? null : url.pathname;
    if (!url.hash && url.pathname === path) {
      pendingTop.current = null;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    router.push(href);
  }

  if (!shared) return <div className={pageClass}>{children}</div>;

  return <div className="site-shell" onClickCapture={navigate}>
    <a className="site-skip-link" href="#site-content">Skip to content</a>
    <Navigation />
    <SiteChromeContext.Provider value={true}>
      <div id="site-content" tabIndex={-1} className={pageClass}>{children}</div>
    </SiteChromeContext.Provider>
    <Footer />
  </div>;
}
