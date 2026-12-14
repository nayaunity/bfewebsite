"use client";

import { memo, useEffect, useRef } from "react";
import { initializeStudio } from "./generated/runtime";
import { revealHeroPhotos } from "./hero-photos";
import "./generated/studio.css";
import "./generated/tool-portrait.css";

const initialized = new WeakSet<HTMLElement>();

function StudioHome({ html }: { html: string }) {
  const root = useRef<HTMLDivElement>(null);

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
    <div id="studio-home" data-concept="world" ref={root}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

// The studio runtime owns this static markup after hydration. Reapplying the
// HTML during same-page navigation would replace its initialized controls.
export default memo(StudioHome);
