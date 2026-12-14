"use client";

import Link from "next/link";
import { useSharedSiteChrome } from "./studio/SiteChromeContext";
import { primaryLinks } from "./studio/navigation";

export default function Footer() {
  if (useSharedSiteChrome()) return null;
  return <footer className="site-footer">
    <div className="site-footer-top"><p className="studio-eyebrow">GOOD IDEAS DESERVE COMPANY.</p><Link href="/#contact">Let’s make<br /><em>something matter.</em><span aria-hidden="true">↗</span></Link></div>
    <div className="site-footer-grid">
      <div><Link href="/" className="site-wordmark"><span>naya</span><small>the black female<br />engineer</small></Link><p>An engineer’s brain. A creator’s eye.<br />A founder’s ambition.</p></div>
      <nav aria-label="Explore"><p className="studio-eyebrow">OPEN A FOLDER</p><Link href="/">The studio →</Link>{primaryLinks.map(link => <Link href={link.href} key={link.href}>{link.label} →</Link>)}<Link href="/blog">The notes →</Link></nav>
      <nav aria-label="Connect"><p className="studio-eyebrow">ELSEWHERE ON THE INTERNET</p><a href="https://instagram.com/theblackfemaleengineer" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://linkedin.com/in/theblackfemaleengineer" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://youtube.com/@theblackfemaleengineer" target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="https://tiktok.com/@theblackfemaleengineer" target="_blank" rel="noopener noreferrer">TikTok ↗</a><Link href="/links">All my links ↗</Link></nav>
    </div>
    <div className="site-footer-bottom"><span>© {new Date().getFullYear()} The Black Female Engineer</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
  </footer>;
}
