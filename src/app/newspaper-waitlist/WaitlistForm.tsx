"use client";

import { useState } from "react";

const INTEREST_OPTIONS = [
  "Send me the ready-made version",
  "I want to build my own with the guide",
  "Both",
];

export default function WaitlistForm({
  location = "hero",
}: {
  location?: string;
}) {
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          tags: ["newspaper-waitlist", `newspaper-interest:${interest}`],
        }),
      });

      const data = await res.json();

      if (res.ok || data.alreadySubscribed) {
        setSubmitted(true);
        fetch("/api/blog/view", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug: "newspaper-waitlist-signup",
            title: `Newspaper Signup: ${interest}`,
          }),
        }).catch(() => {});
        fetch("/api/links/click", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            linkId: `newspaper-waitlist-join-${location}`,
            linkTitle: `Newspaper waitlist signup (${location})`,
            linkUrl: "/newspaper-waitlist",
          }),
        }).catch(() => {});
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 flex-shrink-0 mt-1 text-[var(--accent)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <div>
            <p className="font-serif text-xl text-[var(--foreground)]">
              You are on the list.
            </p>
            <p className="mt-2 text-[var(--gray-600)] leading-relaxed">
              I will email you when the first editions go out. In the meantime,
              the full build guide is free on the blog if you want to start
              printing this week.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor={`newspaper-email-${location}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newspaper-email-${location}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          required
          disabled={loading}
          autoComplete="email"
          className="w-full px-4 py-3 rounded-xl text-base bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--foreground)] placeholder:text-[var(--gray-500)] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cta-bg)]"
        />
      </div>

      <div className="relative">
        <label htmlFor={`newspaper-interest-${location}`} className="sr-only">
          What are you looking for?
        </label>
        <select
          id={`newspaper-interest-${location}`}
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          required
          disabled={loading}
          className={`w-full px-4 py-3 pr-10 rounded-xl text-base bg-[var(--card-bg)] border border-[var(--card-border)] appearance-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cta-bg)] ${
            interest ? "text-[var(--foreground)]" : "text-[var(--gray-500)]"
          }`}
        >
          <option value="" disabled>
            What are you looking for?
          </option>
          {INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none w-5 h-5 text-[var(--gray-500)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-xl text-base font-medium bg-[var(--cta-bg)] text-white hover:opacity-90 transition-opacity disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cta-bg)] focus-visible:ring-offset-2 cursor-pointer"
      >
        {loading ? (
          <svg
            className="w-5 h-5 mx-auto motion-safe:animate-spin"
            fill="none"
            viewBox="0 0 24 24"
            aria-label="Submitting"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          "Join the waitlist"
        )}
      </button>

      {error && (
        <p className="text-sm text-[var(--accent)]" role="alert">
          {error}
        </p>
      )}

      <p className="text-xs text-[var(--gray-500)]">
        No spam. One email when the first editions go out.
      </p>
    </form>
  );
}
