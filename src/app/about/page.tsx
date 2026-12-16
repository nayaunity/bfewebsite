import CommunityStories from "@/components/studio/CommunityStories";
import Link from "next/link";
import { StudioHero, StudioWindow } from "@/components/studio/StudioChrome";
import ToolPortrait from "@/components/studio/ToolPortrait";

const title = "Meet Naya | The Black Female Engineer";
const description = "Engineer, creator, and founder. Meet the person behind a community of 350K+ and the content, ideas, and AI systems in this studio.";
export const metadata = {
  title, description,
  openGraph: { title, description, url: "/about", type: "website", images: [{ url: "/studio/assets/naya-stairs.jpg", alt: "Naya on a sunlit staircase" }] },
  twitter: { card: "summary_large_image" as const, title, description, images: ["/studio/assets/naya-stairs.jpg"] },
};

export default function AboutPage() {
  return <main className="pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]">
    <div className="studio-about-hero">
      <StudioHero file="get-to-know-naya" eyebrow="ENGINEER. CREATOR. FOUNDER." title={<>A few tabs open.<br />A mind of<br /><em>my own.</em></>} description="I’m Nyaradzo, but you can call me Naya. I make technology worth paying attention to, and help people turn what they know into work the world can see.">
        <ToolPortrait />
      </StudioHero>
    </div>
    <div className="studio-editorial-grid">
      <StudioWindow title="the-person-behind-the-work.txt" detail="01 / My story" className="studio-story-window">
        <div className="studio-editorial-content"><p className="studio-eyebrow">BUILT IN MY OWN BUSINESS</p><h2>Curiosity became<br /><em>a company.</em></h2><p>I started in finance, moved into software engineering, and began creating content to bring more people into the conversation around technology.</p><p>The Black Female Engineer grew into a community of 350K+ people. Along the way, I’ve partnered with Microsoft, Amazon, OpenAI, LinkedIn, and Anthropic to make technology feel useful, relevant, and worth exploring.</p><p>Today, I work on both sides of the idea: the storytelling that makes people care, and the systems that help good work happen consistently.</p><Link className="studio-action" href="/work-with-naya">See what we could make <span aria-hidden="true">↗</span></Link></div>
      </StudioWindow>
      <StudioWindow title="how-I-think.txt" detail="02 / A point of view">
        <div className="studio-editorial-content"><p className="studio-eyebrow">THE TOOLS ARE PART OF THE PROCESS</p><h2>Your voice.<br /><em>Still yours.</em></h2><p>ChatGPT, Claude, Grok Bot, Notion, and Canva are part of my everyday work. I use them to move from a thought to something people can see, use, and respond to.</p><p>The decisions are still mine. The point of view, the taste, the final “yes, that sounds like me.” That judgment is what makes your public voice worth trusting. I help founders and executives communicate it with clarity, then build AI teams that keep their branding and perspective consistent.</p><Link className="studio-action" href="/resources">Open my resource folder <span aria-hidden="true">↗</span></Link></div>
      </StudioWindow>
    </div>
    <CommunityStories placement="teaching" />
    <section className="studio-next-step"><p className="studio-eyebrow">NOW, ABOUT YOU</p><h2>You have something<br /><em>worth putting out there.</em></h2><p>A product with a story. A founder with a point of view. A leadership team ready to show up.</p><Link className="studio-action" href="/#your-next">Find your starting point <span aria-hidden="true">↗</span></Link></section>
  </main>;
}
