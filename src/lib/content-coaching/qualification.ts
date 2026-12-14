import { createHmac, timingSafeEqual } from "node:crypto";

// Only imported by server routes. Never send the calendar URL to an unqualified visitor.
export const QUALIFICATION_COOKIE = "coaching-fit";
export const QUALIFICATION_TTL = 30 * 60;
const TOKEN_CONTEXT = "content-coaching-discovery-v1";

export function qualifyApplication(input: unknown): "invalid" | "qualified" | "not-ready" {
  if (!input || typeof input !== "object" || Array.isArray(input)) return "invalid";
  const { goal, investment, timing, authority } = input as Record<string, unknown>;
  if (typeof goal !== "string" || goal.trim().length < 30 || goal.length > 2000 ||
    typeof investment !== "string" || !["ready", "approval", "exploring"].includes(investment) ||
    typeof timing !== "string" || !["today", "next-week", "two-weeks", "four-weeks"].includes(timing) ||
    typeof authority !== "string" || !["self", "together", "researching"].includes(authority)) return "invalid";
  return investment === "ready" && ["today", "next-week", "two-weeks"].includes(timing) &&
    ["self", "together"].includes(authority) ? "qualified" : "not-ready";
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(`${TOKEN_CONTEXT}:${payload}`).digest("base64url");
}

export function createQualificationToken(secret: string, now = Date.now()): string {
  if (!secret) throw new Error("Qualification signing is not configured");
  const payload = Buffer.from(JSON.stringify({ purpose: TOKEN_CONTEXT, expires: now + QUALIFICATION_TTL * 1000 })).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyQualificationToken(token: string | undefined, secret: string, now = Date.now()): boolean {
  if (!token || !secret || token.length > 1024) return false;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return false;
  const expected = Buffer.from(sign(payload, secret));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return false;
  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString());
    return claims.purpose === TOKEN_CONTEXT && Number.isFinite(claims.expires) && claims.expires > now && claims.expires <= now + QUALIFICATION_TTL * 1000;
  } catch { return false; }
}
