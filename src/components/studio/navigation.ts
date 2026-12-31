export const primaryLinks = [
  { href: "/work-with-naya", label: "Explore the work" },
  { href: "/about", label: "Meet Naya" },
  { href: "/resources", label: "For the curious" },
];

export const menuLinks = [
  { href: "/", label: "The studio" },
  ...primaryLinks,
  { href: "/executive-advisory", label: "Executive Content Advisory" },
  { href: "/brand-partnerships", label: "Brand partnerships" },
  { href: "/workshops", label: "Agency & VC workshops" },
  { href: "/blog", label: "The notes" },
];

const publicSections = new Set([
  "about", "work-with-naya", "executive-advisory", "brand-partnerships", "workshops", "resources", "blog", "contact", "community",
  "jobs", "links", "pricing", "privacy", "terms", "talks", "skool",
  "newspaper-waitlist", "building-a-tech-audience", "ai-video-editor-workshop",
  "claude-code-workshop", "claudecode", "cohort", "profile", "members", "subscription",
]);

export function hasSharedNavigation(path: string) {
  return path === "/" || publicSections.has(path.split("/")[1]) ||
    ["/auto-apply", "/portfolio", "/portfolio/customize", "/onboarding/self-identification", "/onboarding/review"].includes(path);
}

/** Only page links belong to the client router. Keep downloads and endpoints native. */
export function internalPageHref(href: string, current: string) {
  const origin = new URL(current);
  let url: URL;
  try { url = new URL(href, origin); } catch { return null; }
  if (!/^https?:$/.test(url.protocol)) return null;
  if (url.origin !== origin.origin && !["theblackfemaleengineer.com", "www.theblackfemaleengineer.com"].includes(url.hostname)) return null;
  if (/^\/(?:api|_next|studio\/assets)(?:\/|$)/.test(url.pathname) || /\.[a-z0-9]{2,6}$/i.test(url.pathname)) return null;
  return url.pathname + url.search + url.hash;
}

/** Normalize old absolute BFE links so editorial pages stay in this site. */
export function isRetiredOfferLink(href: string) {
  const internal = internalPageHref(href, "https://www.theblackfemaleengineer.com");
  const pathname = internal?.split(/[?#]/)[0];
  if (pathname && ["/pricing", "/claudecode", "/claude-code-workshop", "/cohort", "/building-a-tech-audience", "/skool-creators", "/skool-waitlist", "/newspaper-waitlist", "/auto-apply", "/auto-apply/landing"].includes(pathname)) return true;
  // Disgustingly Paid is still sold, so its Skool links stay live in editorial copy.
  if (/^https?:\/\/(?:www\.)?skool\.com\/bigstage(?:\/|$)/i.test(href) || href.startsWith("https://buy.stripe.com/5kQeVcfop7f91y36Ni1VK00")) {
    return true;
  }
  return false;
}

export function editorialLink(href: string) {
  if (isRetiredOfferLink(href)) return { href: "/work-with-naya" };
  const internal = internalPageHref(href, "https://www.theblackfemaleengineer.com");
  if (internal) return { href: internal };
  return { href, target: "_blank", rel: "noopener noreferrer" };
}
