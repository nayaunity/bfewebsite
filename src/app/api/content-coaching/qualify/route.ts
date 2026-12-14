import { NextRequest, NextResponse } from "next/server";
import { createQualificationToken, QUALIFICATION_COOKIE, QUALIFICATION_TTL, qualifyApplication } from "@/lib/content-coaching/qualification";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/api/content-coaching" };
  function reject(status: number, message: string) {
    const response = NextResponse.json({ status: message }, { status, headers: { "Cache-Control": "no-store" } });
    response.cookies.set(QUALIFICATION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
    return response;
  }

  if (request.headers.get("origin") !== request.nextUrl.origin) return reject(403, "invalid");
  if (!request.headers.get("content-type")?.includes("application/json")) return reject(415, "invalid");
  try {
    const raw = await request.text();
    if (raw.length > 12000) return reject(413, "invalid");
    const status = qualifyApplication(JSON.parse(raw));
    if (status === "invalid") return reject(400, "invalid");
    if (status === "not-ready") return reject(200, "not-ready");

    const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
    if (!secret) return reject(503, "unavailable");
    const response = NextResponse.json({ status: "qualified" }, { headers: { "Cache-Control": "no-store" } });
    response.cookies.set(QUALIFICATION_COOKIE, createQualificationToken(secret), { ...cookieOptions, maxAge: QUALIFICATION_TTL });
    return response;
  } catch { return reject(400, "invalid"); }
}
