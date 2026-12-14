import Link from "next/link";
import type { ReactNode } from "react";

export function WindowBar({ title, detail }: { title: string; detail?: string }) {
  return <div className="studio-window-bar"><span className="studio-dots" aria-hidden="true"><i /><i /><i /></span><span>{title}</span><span className="studio-window-detail">{detail || "↗"}</span></div>;
}

export function StudioHero({ file, eyebrow, title, description, children, footer }: {
  file: string; eyebrow: string; title: ReactNode; description: string; children?: ReactNode; footer?: ReactNode;
}) {
  return <section className="studio-page-hero">
    <nav className="studio-desktop-path" aria-label="Breadcrumb"><Link href="/">The studio</Link><span aria-hidden="true">/</span><span aria-current="page">{file}</span></nav>
    <div className="studio-page-hero-window">
      <WindowBar title={file} detail="Naya Bere" />
      <div className="studio-page-hero-content">
        <div><p className="studio-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="studio-hero-description">{description}</p></div>
        {children || <div className="studio-hero-folder" aria-hidden="true"><span className="studio-folder-paper">A little thinking.<br />A lot of<br /><em>possibility.</em></span><span className="studio-folder-shape" /><span className="studio-folder-label">ideas worth opening</span></div>}
      </div>
      {footer}
    </div>
  </section>;
}

export function StudioWindow({ title, detail, children, className = "", id }: { title: string; detail?: string; children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`studio-window ${className}`}><WindowBar title={title} detail={detail} />{children}</section>;
}
