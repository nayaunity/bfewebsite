import assert from "node:assert/strict";
import test from "node:test";
import { createQualificationToken, qualifyApplication, verifyQualificationToken } from "./qualification.ts";

const application = { goal: "Build a consistent public voice. Content currently loses out to client work.", investment: "ready", timing: "today", authority: "self" };

test("only investment-ready decision-makers starting within two weeks qualify", () => {
  for (const investment of ["ready", "approval", "exploring"]) {
    for (const timing of ["today", "next-week", "two-weeks", "four-weeks"]) {
      for (const authority of ["self", "together", "researching"]) {
        const expected = investment === "ready" && timing !== "four-weeks" && authority !== "researching";
        assert.equal(qualifyApplication({ ...application, investment, timing, authority }), expected ? "qualified" : "not-ready", `${investment}/${timing}/${authority}`);
      }
    }
  }
});

test("missing, malformed, and fabricated answers cannot qualify", () => {
  for (const input of [null, [], {}, "qualified", { ...application, investment: true }, { ...application, timing: "0" }, { ...application, authority: "admin" }, { ...application, goal: " " }, { ...application, goal: "x".repeat(2001) }]) {
    assert.equal(qualifyApplication(input), "invalid");
  }
});

test("calendar access requires an authentic, unexpired token", () => {
  const secret = "test-only-signing-key";
  const now = 1800000000000;
  const token = createQualificationToken(secret, now);
  assert.equal(verifyQualificationToken(token, secret, now), true);
  assert.equal(verifyQualificationToken(token, secret, now + 1799999), true);
  assert.equal(verifyQualificationToken(token, secret, now + 1800000), false);
  assert.equal(verifyQualificationToken(token, "wrong-key", now), false);
  assert.equal(verifyQualificationToken(undefined, secret, now), false);
  assert.equal(verifyQualificationToken(token + ".extra", secret, now), false);
  const [payload, signature] = token.split(".");
  assert.equal(verifyQualificationToken(`${payload}.${signature.slice(0, -1)}!`, secret, now), false);
  assert.equal(verifyQualificationToken(`${Buffer.from('{"purpose":"content-coaching-discovery-v1","expires":9999999999999}').toString("base64url")}.${signature}`, secret, now), false);
});

test("missing server configuration fails closed", () => {
  assert.throws(() => createQualificationToken(""));
  assert.equal(verifyQualificationToken("anything", ""), false);
});
