"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- SiteFrame routes cross-page clicks; contact anchors stay native on the homepage. */

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AuthButton } from "./AuthButton";
import DarkModeToggle from "./DarkModeToggle";
import SubscribeModal from "./SubscribeModal";
import { useSharedSiteChrome } from "./studio/SiteChromeContext";
import { menuLinks, primaryLinks } from "./studio/navigation";

export default function Navigation() {
  return useSharedSiteChrome() ? null : <SiteNavigation />;
}

function SiteNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const current = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", close); document.removeEventListener("pointerdown", outside); };
  }, [open]);

  return <>
    <header ref={header} className="site-navigation" onClick={event => { if (event.target instanceof Element && event.target.closest("a")) setOpen(false); }}>
      <div className="site-nav-inner">
        <Link className="site-wordmark" href="/" aria-label="Naya, home"><span>naya</span><small>the black female<br />engineer</small></Link>
        <nav className="site-desktop-links" aria-label="Main navigation">
          {primaryLinks.map(link => <Link key={link.href} href={link.href} aria-current={current(link.href) ? "page" : undefined}>{link.label}</Link>)}
        </nav>
        <a className="site-nav-contact" href="/#brief-form">Start a conversation <span aria-hidden="true">↗</span></a>
        <button ref={menuButton} className="site-menu-toggle" aria-expanded={open} aria-controls="studio-site-menu" onClick={() => setOpen(!open)}>Menu <span aria-hidden="true">{open ? "−" : "+"}</span></button>
      </div>
      <div id="studio-site-menu" className="site-menu-panel" hidden={!open}>
        <nav aria-label="More navigation">
          {menuLinks.map((link, i) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={current(link.href) ? "page" : undefined}><small>0{i + 1}</small>{link.label}<span aria-hidden="true">→</span></Link>)}
          <a href="/#brief-form" onClick={() => setOpen(false)}><small>0{menuLinks.length + 1}</small>Start a conversation<span aria-hidden="true">→</span></a>
        </nav>
        <div className="site-menu-utilities"><button onClick={() => { setOpen(false); setSubscribing(true); }}>Subscribe to the notes ↗</button><AuthButton /><DarkModeToggle /></div>
      </div>
    </header>
    <SubscribeModal isOpen={subscribing} onClose={() => setSubscribing(false)} />
  </>;
}
