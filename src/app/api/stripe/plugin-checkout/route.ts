import { NextResponse } from "next/server";

// Existing purchases and webhooks remain intact; new sales are retired.
export async function POST() {
  return NextResponse.json(
    { error: "This offer is no longer available. Explore the current ways to work with Naya.", url: "/work-with-naya" },
    { status: 410 }
  );
}
