"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import styles from "./engagement.module.css";

type Result = "qualified" | "not-ready" | null;

export default function DiscoveryApplication() {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Result>(null);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (result) resultRef.current?.focus(); }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const submitted = Object.fromEntries(form) as Record<string, string>;
    setAnswers(submitted);
    try {
      const response = await fetch("/api/content-coaching/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitted),
      });
      const data = await response.json();
      if (!response.ok || !["qualified", "not-ready"].includes(data.status)) {
        throw new Error("Please try again. We couldn’t check your answers just now.");
      }
      setResult(data.status);
    } catch {
      setError("Please try again. We couldn’t check your answers just now.");
    } finally {
      setPending(false);
    }
  }

  if (!open) return <div className={styles.booking}>
    <span className={styles.calendarIcon} aria-hidden="true">90<small>DAYS TO BUILD</small></span>
    <button type="button" className="studio-action" onClick={() => setOpen(true)}>Apply for a discovery call <span aria-hidden="true">↗</span></button>
    <p>A few questions first.<br />A conversation with Naya if it’s a fit.</p>
  </div>;

  if (result) return <div className={styles.applicationResult} ref={resultRef} tabIndex={-1} role="status">
    <p className="studio-eyebrow">{result === "qualified" ? "LET’S TALK" : "A BETTER NEXT STEP"}</p>
    <h3>{result === "qualified" ? "This looks like a fit." : "Let’s meet when you’re ready."}</h3>
    {result === "qualified" ? <>
      <p>You’re ready to invest and get started. Choose a time for a 15-minute discovery call with Naya to talk through your goals and the engagement.</p>
      <a className="studio-action" href="/api/content-coaching/book">Book your discovery call <span aria-hidden="true">↗</span></a>
      <p className={styles.applicationHint}>If someone shares the decision, bring them to the call.</p>
    </> : <>
      <p>This engagement works best when you’re ready to make a meaningful investment and start within two weeks. For now, explore the content resources and come back when the timing fits.</p>
      <Link href="/resources/content-engineering-blueprint" className="studio-action">Explore the content blueprint <span aria-hidden="true">↗</span></Link>
    </>}
    <button type="button" className={styles.editAnswers} onClick={() => setResult(null)}>Edit my answers</button>
  </div>;

  return <form className={styles.application} onSubmit={submit}>
    <fieldset disabled={pending}>
      <legend>Before we find a time</legend>
      <label htmlFor="coaching-goal">What would you like your content to do for your business, and what’s getting in the way?</label>
      <textarea autoFocus id="coaching-goal" name="goal" required minLength={30} maxLength={2000} defaultValue={answers.goal} rows={4} placeholder="The outcome you want and the challenge you’re facing" aria-describedby="coaching-goal-hint" />
      <p id="coaching-goal-hint" className={styles.applicationHint}>A couple of sentences is enough.</p>

      <fieldset className={styles.choices}>
        <legend>Are you ready to put a meaningful investment towards building your content brand and AI team?</legend>
        <label><input type="radio" name="investment" value="ready" defaultChecked={answers.investment === "ready"} required />Yes, I’m ready to invest.</label>
        <label><input type="radio" name="investment" value="approval" defaultChecked={answers.investment === "approval"} />I need to secure the investment first.</label>
        <label><input type="radio" name="investment" value="exploring" defaultChecked={answers.investment === "exploring"} />I’m exploring, not ready to invest yet.</label>
      </fieldset>

      <fieldset className={styles.choices}>
        <legend>If we’re a fit, when are you ready to start?</legend>
        {[["today", "Today"], ["next-week", "Next week"], ["two-weeks", "Within 2 weeks"], ["four-weeks", "Within 4 weeks"]].map(([value, label]) => <label key={value}><input type="radio" name="timing" value={value} defaultChecked={answers.timing === value} required />{label}</label>)}
      </fieldset>

      <label htmlFor="coaching-authority">Will you be making the decision to move forward?</label>
      <select id="coaching-authority" name="authority" required defaultValue={answers.authority || ""}>
        <option value="" disabled>Select one</option>
        <option value="self">Yes, I make the decision.</option>
        <option value="together">I share the decision and can bring the other decision-maker.</option>
        <option value="researching">I’m researching for someone else.</option>
      </select>
      <button type="submit" className="studio-action" disabled={pending}>{pending ? "Checking your answers…" : "Check my fit"}<span aria-hidden="true">↗</span></button>
      <p className={styles.applicationHint}>If your readiness and timing match the engagement, you’ll see the booking calendar.</p>
      {error && <p role="alert" className={styles.applicationError}>{error}</p>}
    </fieldset>
  </form>;
}
