"use client";

import { useState } from "react";

const url = "https://www.theblackfemaleengineer.com/workshops";
const introduction = `Sharing a workshop worth considering for our executives or portfolio founders. Naya Bere, the engineer and creator behind The Black Female Engineer's 350K+ community, leads a half-day session on turning leadership expertise into a credible public voice, with AI supporting execution. Designed for 15–30 participants, it includes an individual social audit, positioning and voice work, content drafts, and a 30-day publishing plan. The agenda, sample audit, deliverables, and next step are all here: ${url}`;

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
    <div className="flex flex-wrap gap-3">
      <button type="button" className="studio-action" onClick={() => copy("link")}>Copy page link <span aria-hidden="true">↗</span></button>
      <button type="button" className="underline underline-offset-4 text-[var(--accent)] px-2 py-3" onClick={() => copy("intro")}>Copy an introduction</button>
    </div>
    <p role="status" className="min-h-5 text-sm text-[var(--gray-600)]">{status}</p>
    {fallback && <label className="block text-sm">Ready to share<textarea className="mt-2 w-full min-h-40 p-3 border border-[var(--card-border)] bg-[var(--card-bg)]" readOnly value={fallback} onFocus={event => event.currentTarget.select()} /></label>}
  </div>;
}
