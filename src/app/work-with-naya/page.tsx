import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, StudioWindow } from "@/components/studio/StudioChrome";
import Image from "next/image";
import PageViewTracker from "./PageViewTracker";

const title = "Work with Naya | The Black Female Engineer";
const description = "Brand partnerships, content workshops, and 1:1 content coaching for founders and executives. Creative thinking, with AI systems for scale.";
export const metadata = {
  title, description,
  openGraph: { title, description, url: "/work-with-naya", type: "website", images: [{ url: "/studio/assets/naya-on-set.jpg", alt: "Naya on a creator shoot" }] },
  twitter: { card: "summary_large_image" as const, title, description, images: ["/studio/assets/naya-on-set.jpg"] },
};

const offers = [
  { file: "brand-partnerships", label: "FOR BRANDS", title: <>Give people a reason<br />to <em>care.</em></>, description: "Your product has a story beyond the feature list. I bring an engineer’s understanding and a creator’s point of view to content that shows people where your technology fits in their lives.", points: ["Product storytelling", "Educational content", "Creator-led campaigns", "A community of 350K+ behind the work"], cta: "Talk about a partnership", subject: "Brand Partnership Inquiry" },
  { file: "content-coaching", label: "FOR FOUNDERS & C-SUITE EXECUTIVES", title: <>Your expertise.<br /><em>Your voice.</em></>, description: "Three months of weekly 1:1 content coaching to develop your ideas, sharpen your voice, and build your presence. Alongside the coaching, we build an AI system trained on you to help you scale the work.", points: ["Weekly 1:1 content coaching", "Your voice guide and AI system", "A shared support channel", "Monthly results reports"], cta: "Discuss content coaching", subject: "Executive Content Coaching Inquiry" },
  { file: "workshops", label: "FOR AGENCIES & VC TEAMS", title: <>Your leaders have<br /><em>something to say.</em></>, description: "A half-day content workshop for the executives or founders you support. We connect their expertise to a practical content approach and show where AI can help.", points: ["An individual social audit for each participant", "Practical content development", "AI workflows for the way they work", "VC cohorts of 15 to 30 founders"], cta: "Plan a workshop", subject: "Content Workshop Inquiry" },
  { file: "the-next-chapter", label: "AFTER COACHING", title: <>Keep the system<br /><em>working for you.</em></>, description: "Once your AI content team is trained, we can keep supporting it with monthly review and tuning. Prefer to run it yourself? We can discuss access to your trained system.", points: ["For coaching graduates", "Monthly review and tuning", "Managed support or independent use"], cta: "Discuss ongoing support", subject: "Ongoing AI Content Support Inquiry" },
];

export default function WorkWithNayaPage() {
  return <>
    <Navigation /><PagePresenceTracker page="work-with-naya" /><PageViewTracker />
    <main className="pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]">
      <StudioHero file="work-with-naya" eyebrow="LET’S PUT YOUR EXPERTISE OUT IN THE WORLD" title={<>Good work.<br /><em>Seen. Heard. Felt.</em></>} description="For brands with a story worth telling, and leaders with something worth saying. Here’s how we can work together.">
        <figure className="studio-portrait-window"><Image src="/studio/assets/naya-on-set.jpg" width={1179} height={960} alt="Naya on a creator shoot" priority /><figcaption>The story is the work.</figcaption></figure>
      </StudioHero>
      <div className="studio-offers">
        {offers.map((offer, index) => <StudioWindow key={offer.file} title={offer.file} detail={`0${index + 1}`}>
          <div className="studio-offer-content"><p className="studio-eyebrow">{offer.label}</p><h2>{offer.title}</h2><p>{offer.description}</p><ul>{offer.points.map(point => <li key={point}>{point}</li>)}</ul><a className="studio-action" href={`mailto:naya@bfepartnerships.com?subject=${encodeURIComponent(offer.subject)}`}>{offer.cta}<span aria-hidden="true">↗</span></a></div>
        </StudioWindow>)}
      </div>
    </main><Footer />
  </>;
}
