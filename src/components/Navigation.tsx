"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AuthButton } from "./AuthButton";
import DarkModeToggle from "./DarkModeToggle";
import SubscribeModal from "./SubscribeModal";

const links = [
  { href: "/work-with-naya", label: "Work with me" },
  { href: "/resources", label: "Resources" },
  { href: "/blog", label: "The notes" },
  { href: "/about", label: "About" },
  { href: "/community", label: "Community" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return <>
    <header className="site-navigation">
      <div className="site-nav-inner">
        <Link className="site-wordmark" href="/" aria-label="Naya, home"><span>naya</span><small>the black female<br />engineer</small></Link>
        <nav className="site-desktop-links" aria-label="Main navigation">
          {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname.startsWith(link.href) ? "page" : undefined}>{link.label}</Link>)}
        </nav>
        <div className="site-desktop-account"><AuthButton /></div>
        <button ref={menuButton} className="site-menu-toggle" aria-expanded={open} aria-controls="studio-site-menu" onClick={() => setOpen(!open)}>Menu <span aria-hidden="true">{open ? "−" : "+"}</span></button>
      </div>
      <div id="studio-site-menu" className="site-menu-panel" hidden={!open}>
        <nav aria-label="More navigation">
          {links.map((link, i) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname.startsWith(link.href) ? "page" : undefined}><small>0{i + 1}</small>{link.label}<span aria-hidden="true">↗</span></Link>)}
          <Link href="/contact" onClick={() => setOpen(false)}><small>06</small>Get in touch<span aria-hidden="true">↗</span></Link>
        </nav>
        <div className="site-menu-utilities"><button onClick={() => { setOpen(false); setSubscribing(true); }}>Subscribe to the notes ↗</button><AuthButton /><DarkModeToggle /></div>
      </div>
    </header>
    <SubscribeModal isOpen={subscribing} onClose={() => setSubscribing(false)} />
  </>;
}
