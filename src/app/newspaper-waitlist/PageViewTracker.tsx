"use client";

import { useEffect } from "react";

export default function PageViewTracker() {
  useEffect(() => {
    fetch("/api/blog/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: "newspaper-waitlist",
        title: "Personal Newspaper Waitlist",
      }),
    }).catch(() => {});
  }, []);

  return null;
}
