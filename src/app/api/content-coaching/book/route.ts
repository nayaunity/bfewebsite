import { after, NextRequest, NextResponse } from "next/server";
import { QUALIFICATION_COOKIE, verifyQualificationToken } from "@/lib/content-coaching/qualification";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "";
  const qualified = verifyQualificationToken(request.cookies.get(QUALIFICATION_COOKIE)?.value, secret);
  if (!qualified) return NextResponse.redirect(new URL("/executive-advisory#discovery-call", request.url), { status: 303, headers: { "Cache-Control": "no-store" } });

  const bookingUrl = "https://calendly.com/naya-bfepartnerships/15-minute-chat";
  after(async () => {
    try {
      await prisma.linkClick.create({ data: { linkId: "content-coaching-discovery", linkTitle: "90-Day Engagement: Qualified Discovery Call", linkUrl: "/api/content-coaching/book" } });
    } catch { console.error("Could not record qualified discovery-call click"); }
  });
  return NextResponse.redirect(bookingUrl, { status: 303, headers: { "Cache-Control": "no-store" } });
}
