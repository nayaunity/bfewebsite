"use client";

import { useEffect } from "react";

export default function PageViewTracker() {
  useEffect(() => {
    fetch("/api/blog/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: "ai-video-editor-workshop",
        title: "Inside my AI editing workflow",
      }),
    }).catch(() => {});
  }, []);

  return null;
}
