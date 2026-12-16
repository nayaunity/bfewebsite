import assert from "node:assert/strict";
import test from "node:test";
import { buildProposalDraft, workshopType } from "./proposal.ts";

function example(engagement = "agency") {
  const data = new FormData();
  data.set("name", "Test Person");
  data.set("email", "test+request@example.org");
  data.set("organization", "Example & Co.");
  data.set("engagement", engagement);
  return data;
}

test("each audience can request a proposal with just the four required fields", () => {
  for (const [key, label] of Object.entries({
    executive: "Individual executive", team: "Leadership team", agency: "Agency client", vc: "VC portfolio",
  })) {
    const draft = buildProposalDraft(example(key));
    assert.ok(draft);
    const url = new URL(draft.href);
    assert.equal(url.protocol, "mailto:");
    assert.equal(url.pathname, "naya@bfepartnerships.com");
    assert.equal(url.searchParams.get("subject"), "Workshop proposal request | " + label);
    const body = url.searchParams.get("body");
    assert.ok(body);
    assert.ok(body.includes("Workshop for: " + label));
    assert.ok(body.includes("Work email: test+request@example.org"));
    assert.ok(body.includes("Organization / agency: Example & Co."));
    assert.doesNotMatch(body, /Referring|timing|participants|challenge/);
    assert.ok(draft.text.endsWith(body));
  }
});

test("invalid categories and incomplete contact details never generate a draft", () => {
  for (const value of [null, "", "support", "__proto__", "toString"]) {
    assert.equal(workshopType(value), "");
    assert.equal(buildProposalDraft(example(value ?? "")), null);
  }
  for (const key of ["name", "email", "organization", "engagement"]) {
    const data = example();
    data.set(key, "   ");
    assert.equal(buildProposalDraft(data), null);
    data.delete(key);
    assert.equal(buildProposalDraft(data), null);
  }
});

test("referrals and optional details survive in both draft versions, within the body only", () => {
  const data = example("team");
  data.set("referrer", "Example PR & Partners #1");
  data.set("challenge", "Make our team’s expertise visible.\n&cc=example@example.org");
  data.set("timing", "Early April");
  data.set("participants", "12");
  const draft = buildProposalDraft(data);
  assert.ok(draft);
  const url = new URL(draft.href);
  assert.deepEqual(Array.from(url.searchParams.keys()), ["subject", "body"]);
  assert.equal(url.hash, "");
  const body = url.searchParams.get("body");
  assert.ok(body);
  for (const field of ["referrer", "challenge", "timing", "participants"]) {
    assert.ok(body.includes(String(data.get(field))));
  }
  assert.ok(draft.text.endsWith(body));
  assert.doesNotMatch(url.searchParams.get("subject") ?? "", /Example PR/);
});

test("private advisory requests keep the right subject and need only contact fields", () => {
  const form = example();
  form.delete("engagement");
  const draft = buildProposalDraft(form, "advisory");
  assert.ok(draft);
  assert.equal(draft.type, "advisory");
  assert.match(draft.text, /Private advisory proposal request/);
  assert.doesNotMatch(draft.text, /Workshop|Referring|support|participants|undefined/);
  for (const key of ["name", "email", "organization"]) {
    const incomplete = example();
    incomplete.set(key, " ");
    assert.equal(buildProposalDraft(incomplete, "advisory"), null);
  }
});

test("advisory preserves referral and optional context without adding mail recipients", () => {
  const form = example("vc");
  form.set("role", "CEO");
  form.set("challenge", "Drafting & review #1");
  form.set("timing", "2027-02-05");
  form.set("support", "Internal PR team");
  form.set("referrer", "Partner & Company #2&cc=x@example.org");
  const draft = buildProposalDraft(form, "advisory");
  assert.ok(draft);
  const url = new URL(draft.href);
  assert.equal(url.pathname, "naya@bfepartnerships.com");
  assert.deepEqual(Array.from(url.searchParams.keys()), ["subject", "body"]);
  const body = url.searchParams.get("body")!;
  for (const key of ["role", "challenge", "timing", "support", "referrer"]) {
    assert.ok(body.includes(String(form.get(key))));
  }
  assert.match(body, /coordinate next steps with the referring partner/i);
  assert.ok(draft.text.endsWith(body));
  assert.doesNotMatch(body, /Workshop for/);
});
