"use client";

import { memo, useEffect, useRef } from "react";
import { initializeStudio } from "./generated/runtime";
import "./generated/studio.css";
import "./generated/tool-portrait.css";

const initialized = new WeakSet<HTMLElement>();

function StudioHome({ html }: { html: string }) {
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
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

// The studio runtime owns this static markup after hydration. Reapplying the
// HTML during same-page navigation would replace its initialized controls.
export default memo(StudioHome);
