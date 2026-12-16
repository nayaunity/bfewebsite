import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type Story = {
  id: "workflow" | "reel" | "footage" | "teaching";
  name: string;
  month: string; // YYYY-MM of the original post
  title?: string;
  quote: string;
  topic: string;
  result?: { value: string; caption: string };
};

// Keep only the display fields approved for public use here. No raw posts or source links.
const approvedStories: Story[] = [];

function getStories(): Story[] {
  if (process.env.NODE_ENV === "development" && !process.env.VERCEL) {
    const path = join(process.cwd(), ".community-stories.local.json");
    if (existsSync(path)) return JSON.parse(readFileSync(path, "utf8"));
  }
  return approvedStories;
}

export const communityStories = getStories();
