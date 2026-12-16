import type { Metadata } from "next";
import StudioHome from "@/components/studio/StudioHome";
import CommunityStories from "@/components/studio/CommunityStories";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import markup from "@/components/studio/generated/markup.json";

const title = "Naya Bere | Content Coaching, Brand Partnerships & AI Systems";
const description = "Content that earns consideration. Brand partnerships, executive content coaching, and AI systems with Naya Bere. An engineer, creator, and founder with a community of 350K+.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title, description, url: "/", type: "website",
    images: [{ url: "/studio/assets/naya-hero-updated.jpg", width: 1752, height: 2336, alt: "Naya Bere, The Black Female Engineer" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/studio/assets/naya-hero-updated.jpg"] },
  icons: { icon: "/studio/assets/favicon.svg" },
};

export default function Home() {
  return (
    <>
      <PagePresenceTracker page="home" />
      <StudioHome html={markup.html}>
        <CommunityStories placement="reel" />
      </StudioHome>
    </>
  );
}
