"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { StudioWindow } from "@/components/studio/StudioChrome";
import { buildWorkshopDraft, proposalAddress, workshopType, workshopTypes } from "./proposal";
import css from "./workshops.module.css";

function AudienceField() {
  const params = useSearchParams();
  const preset = workshopType(params.get("inquiry"));
  return <select name="engagement" required value={preset} onChange={event => {
    // Keep direct links, manual choices and Back in sync. Only the public category goes in the URL.
    const url = new URL(window.location.href);
    url.searchParams.set("inquiry", event.target.value);
    window.history.replaceState(null, "", url);
  }}>
    <option value="" disabled>Choose who it’s for</option>
    {Object.entries(workshopTypes).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
  </select>;
}

function DraftStatus({ draft }: { draft: NonNullable<ReturnType<typeof buildWorkshopDraft>> }) {
  const params = useSearchParams();
  if (draft.type !== workshopType(params.get("inquiry"))) return null;
  return <>
    <p>Your draft is ready. Send it in your email app to complete the request.</p>
    <details><summary>Email app didn’t open? Copy the draft</summary>
      <textarea readOnly rows={8} aria-label="Workshop email draft" value={draft.text} onFocus={event => event.currentTarget.select()} />
    </details>
  </>;
}

export default function WorkshopProposal() {
  const [draft, setDraft] = useState<ReturnType<typeof buildWorkshopDraft>>(null);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = buildWorkshopDraft(new FormData(event.currentTarget));
    if (!message) return;
    setDraft(message);
    window.location.href = message.href;
  }

  return <StudioWindow title="Workshop proposal" detail="Email draft">
    <form className={css.form} aria-label="Workshop proposal" method="post" onSubmit={prepare} onChange={() => setDraft(null)}>
      <p className={css.recipient}>To <span>{proposalAddress}</span></p>
      <label>Name<input name="name" autoComplete="name" maxLength={100} required pattern=".*\S.*" /></label>
      <label>Work email<input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
      <label>Organization / agency<input name="organization" autoComplete="organization" maxLength={150} required pattern=".*\S.*" /></label>
      <label>Who is the workshop for?
        <Suspense fallback={<select required><option value="">Choose who it’s for</option></select>}><AudienceField /></Suspense>
        <noscript>Please email your request directly to {proposalAddress}.</noscript>
      </label>
      <fieldset>
        <legend>Optional details</legend>
        <div className={css.optional}>
          <label>Expected participants<input name="participants" type="number" min="1" step="1" inputMode="numeric" /></label>
          <label>Preferred timing<input name="timing" maxLength={100} placeholder="A date or a time frame" /></label>
          <label className={css.full}>Main communications or visibility challenge<textarea name="challenge" rows={3} maxLength={600} placeholder="What would you like your leaders to be known for?" /></label>
          <label className={css.full}>Referring agency or partner<input name="referrer" maxLength={150} /></label>
        </div>
      </fieldset>
      <p className={css.hint}>Please leave out confidential details and client names. Review and send the request in your email app.</p>
      <button type="submit" className="studio-action">Open my email draft <span aria-hidden="true">↗</span></button>
      <div className={css.full} role="status">
        {draft && <DraftStatus draft={draft} />}
      </div>
    </form>
  </StudioWindow>;
}
