import CommunityStories from "@/components/studio/CommunityStories";
import Link from "next/link";
import { StudioHero, StudioWindow } from "@/components/studio/StudioChrome";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import PageViewTracker from "./PageViewTracker";

const title = "Inside my AI editing workflow | Naya Bere";
const description = "A look inside Naya’s own content system, from a folder of footage to a first cut. Creative judgment, supported by AI.";
export const metadata = {
  title, description,
  openGraph: { title, description, url: "/ai-video-editor-workshop", type: "website", images: [{ url: "/videos/grok-editor-demo-poster.jpg", alt: "Naya’s AI editing workflow" }] },
  twitter: { card: "summary_large_image" as const, title, description, images: ["/videos/grok-editor-demo-poster.jpg"] },
};
const stages = [
  { title: "Start with the idea.", text: "The footage, the voiceover, and a reference for the feeling I want. A clear brief gives the system something useful to work with." },
  { title: "Give each role a job.", text: "Voice assembles the voiceover. Scout finds footage. QA checks the clips. Cuts works on the edit. A coordinator connects the work." },
  { title: "Keep the creative judgment.", text: "I review the storyboard, the mockup, and the render. The system works within my rules; I decide what is ready to put my name to." },
];
export default function AIEditingProject() {
  return <>
    <PagePresenceTracker page="ai-video-editor-workshop" /><PageViewTracker />
    <main className="pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]">
      <StudioHero file="inside-the-ai-editing-team" eyebrow="FROM MY OWN WORKBENCH" title={<>A folder of footage.<br /><em>A first cut.</em></>} description="I built an AI editing workflow around the way I actually make content. Here’s a look at the system behind the work, and the creative decisions that stay with me." />
      <div className="studio-project-layout">
        <StudioWindow title="the-workflow.mp4" detail="51 seconds / Walkthrough"><div className="studio-project-video"><video controls playsInline preload="metadata" poster="/videos/grok-editor-demo-poster.jpg" aria-label="Walkthrough of Naya’s AI video editing workflow"><source src="/videos/grok-editor-demo.mp4" type="video/mp4" /></video><p>From footage and a style reference to an edit I can review.</p></div></StudioWindow>
        <StudioWindow title="a-finished-reel.mp4" detail="The output"><div className="studio-project-reel"><video controls playsInline preload="metadata" poster="/videos/ai-video-editor-reel-poster.jpg" aria-label="A Reel made with Naya’s AI editing team"><source src="/videos/ai-video-editor-reel.mp4" type="video/mp4" /></video></div></StudioWindow>
      </div>
      <div className="studio-process-grid">{stages.map((stage, i) => <StudioWindow key={stage.title} title={`0${i + 1} / The process`}><div className="studio-editorial-content"><h2>{stage.title}</h2><p>{stage.text}</p></div></StudioWindow>)}</div>
      <CommunityStories placement="footage" />
      <section className="studio-next-step"><p className="studio-eyebrow">YOUR EXPERTISE IS A BUSINESS ASSET</p><h2>Build trust in your thinking.<br /><em>Scale the voice behind it.</em></h2><p>Buyers need a reason to trust your judgment before they choose your company. In the 90-day engagement, we sharpen your positioning and build an AI content team that brings your expertise into the conversations that matter.</p><Link className="studio-action" href="/executive-advisory">Explore Executive Content Advisory <span aria-hidden="true">↗</span></Link><Link className="studio-text-link" href="/#work">Back to the studio’s work →</Link></section>
    </main>
  </>;
}
