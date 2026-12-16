"use client";

import { memo, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { initializeStudio } from "./generated/runtime";
import { revealHeroPhotos } from "./hero-photos";
import "./generated/studio.css";
import "./generated/tool-portrait.css";

const initialized = new WeakSet<HTMLElement>();

// Mounting the portal must preserve the decoded photo layers, the portal's
// target and all handlers attached by the studio runtime.
const StudioMarkup = memo(function StudioMarkup({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

function StudioHome({ html, children }: { html: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<Element | null>(null);
  const mountHome = useCallback((element: HTMLDivElement | null) => {
    root.current = element;
    setSlot(element?.querySelector("[data-community-stories]") ?? null);
  }, []);

  // A direct fragment visit can arrive before the reader mounts in the portal.
  // Preserve any scroll position the browser has already restored.
  useEffect(() => {
    if (window.location.hash === "#testimonials" && window.scrollY === 0) {
      slot?.querySelector("#testimonials")?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [slot]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let active = true;
    const layers = Array.from(element.querySelectorAll<HTMLImageElement>(".collage-photo"));
    void revealHeroPhotos(layers, () => {
      // One browser paint reveals the complete, already decoded composition.
      layers.forEach(layer => layer.style.removeProperty("visibility"));
    }, () => active);
    // Strict Mode replays effects on the same DOM. Register handlers once.
    if (!initialized.has(element)) {
      initializeStudio(element);
      initialized.add(element);
    }
    return () => {
      active = false;
      element.querySelectorAll("video").forEach(video => video.pause());
    };
  }, []);

  return (
    <div id="studio-home" data-concept="world" ref={mountHome}>
      <StudioMarkup html={html} />
      {slot && createPortal(children, slot)}
    </div>
  );
}

// The studio runtime owns this static markup after hydration. Reapplying the
// HTML during same-page navigation would replace its initialized controls.
export default memo(StudioHome);
