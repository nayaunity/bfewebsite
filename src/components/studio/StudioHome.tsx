"use client";

import { useEffect, useRef } from "react";
import { initializeStudio } from "./generated/runtime";
import "./generated/studio.css";

const initialized = new WeakSet<HTMLElement>();

export default function StudioHome({ html }: { html: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    // Strict Mode replays effects on the same DOM. Register handlers once.
    if (!initialized.has(element)) {
      initializeStudio(element);
      initialized.add(element);
    }
    return () => element.querySelectorAll("video").forEach(video => video.pause());
  }, []);

  return (
    <div id="studio-home" data-concept="world" ref={root}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
