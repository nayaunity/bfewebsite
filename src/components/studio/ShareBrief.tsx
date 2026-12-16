"use client";

import { useState } from "react";

const url = "https://www.theblackfemaleengineer.com/workshops";
const introduction = `Sharing a four-hour AI-powered executive thought leadership workshop led by Naya Bere, founder of The Black Female Engineer. The session includes individual social audits, executive positioning, a personalized AI-supported content workflow, three content drafts and a 30-day execution plan. It can be tailored to an individual executive, leadership team or group of founders. Details: ${url}`;

export default function ShareBrief() {
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState("");
  async function copy(kind: "link" | "intro") {
    const text = kind === "link" ? url : introduction;
    try {
      await navigator.clipboard.writeText(text);
      setFallback("");
      setStatus(kind === "link" ? "Workshop link copied." : "Introduction copied. Ready to paste into your own message.");
    } catch {
      setFallback(text);
      setStatus("Select and copy the text below.");
    }
  }
  return <div className="space-y-4">
    <div className="flex flex-wrap gap-x-6 gap-y-0 text-sm">
      <button type="button" className="underline underline-offset-4 text-[var(--accent)] py-3" onClick={() => copy("link")}>Copy page link</button>
      <button type="button" className="underline underline-offset-4 text-[var(--accent)] py-3" onClick={() => copy("intro")}>Copy an introduction</button>
    </div>
    <p role="status" className="min-h-5 text-sm text-[var(--gray-600)]">{status}</p>
    {fallback && <label className="block text-sm">Ready to share<textarea className="mt-2 w-full min-h-40 p-3 border border-[var(--card-border)] bg-[var(--card-bg)]" readOnly value={fallback} onFocus={event => event.currentTarget.select()} /></label>}
  </div>;
}
