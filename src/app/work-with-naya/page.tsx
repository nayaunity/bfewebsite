import CommunityStories from "@/components/studio/CommunityStories";
import Link from "next/link";
import Image from "next/image";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, StudioWindow } from "@/components/studio/StudioChrome";
import offers from "@/components/studio/generated/offers.json";
import PageViewTracker from "./PageViewTracker";

const title = "Work with Naya | The Black Female Engineer";
const description = "Brand partnerships, content workshops, and 1:1 content coaching for founders and executives. Creative thinking, with AI systems for scale.";
export const metadata = {
  title, description,
  openGraph: { title, description, url: "/work-with-naya", type: "website", images: [{ url: "/studio/assets/naya-on-set.jpg", alt: "Naya on a creator shoot" }] },
  twitter: { card: "summary_large_image" as const, title, description, images: ["/studio/assets/naya-on-set.jpg"] },
};

export default function WorkWithNayaPage() {
  return <>
    <PagePresenceTracker page="work-with-naya" /><PageViewTracker />
    <main className="pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]">
      <StudioHero file="work-with-naya" eyebrow="LET’S PUT YOUR EXPERTISE OUT IN THE WORLD" title={<>Good work.<br /><em>Seen. Heard. Felt.</em></>} description="For brands with a story worth telling, and leaders with something worth saying. Here’s how we can work together.">
        <figure className="studio-portrait-window"><Image src="/studio/assets/naya-on-set.jpg" width={1179} height={960} alt="Naya on a creator shoot" priority /><figcaption>The story is the work.</figcaption></figure>
      </StudioHero>
      <div className="studio-offers">
        {offers.map((offer, index) => <StudioWindow key={offer.label} id={offer.inquiry} title={offer.label} detail={`0${index + 1}`}>
          <div className="studio-offer-content">
            <p className="studio-eyebrow">{offer.label}</p>
            <h2>{offer.title}</h2>
            <p>{offer.copy}</p>
            <ul>{offer.formats.split(' / ').map(point => <li key={point}>{point}</li>)}</ul>
            <Link className="studio-action" href={offer.inquiry === "founder" ? "/content-coaching" : offer.inquiry === "brand" ? "/brand-partnerships" : offer.inquiry === "agency" ? "/workshops" : `/?inquiry=${offer.inquiry}#brief-form`}>{offer.inquiry === "agency" ? "Explore the workshop" : offer.inquiry === "brand" ? "Explore brand partnerships" : offer.cta}<span aria-hidden="true">↗</span></Link>
            {offer.inquiry === "agency" && (
              <Link href="/executive-advisory" className="mt-3 flex min-h-11 w-fit items-center gap-2 text-sm text-[var(--accent)]">
                <span className="underline underline-offset-4">Explore 1:1 executive advisory</span>
                <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
        </StudioWindow>)}
      </div>
      <CommunityStories placement="reel" />
      <section className="studio-next-step"><p className="studio-eyebrow">A LOOK INSIDE MY OWN BUSINESS</p><h2>See the thinking<br /><em>in action.</em></h2><p>A working AI editing team, built around my footage, my references, and my creative judgment.</p><Link className="studio-action" href="/ai-video-editor-workshop">Inside the AI editing workflow <span aria-hidden="true">↗</span></Link></section>
    </main>
  </>;
}
