import type { Metadata } from "next";
import Image from "next/image";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, WindowBar } from "@/components/studio/StudioChrome";
import PageViewTracker from "./PageViewTracker";
import DiscoveryCallButton from "./DiscoveryCallButton";
import styles from "./engagement.module.css";

const title = "90-Day Content Coaching for Executives | Naya Bere";
const description = "Three months of 1:1 content coaching for founders and executives. Find your voice, build a consistent presence, and leave with an AI team trained on you.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/content-coaching" },
  openGraph: { title, description, url: "/content-coaching", type: "website", images: [{ url: "/studio/assets/naya-on-set.jpg", alt: "Naya behind the scenes on a creator shoot" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/studio/assets/naya-on-set.jpg"] },
};

const phases = [
  { days: "01–30", file: "01 / Find your voice", title: "Make the thinking visible.", copy: "We get clear on who you want to reach, what you want to be known for, and how you actually speak. We turn your expertise into content and build your tone-of-voice guide.", outcome: "A clear point of view. A voice guide that sounds like you." },
  { days: "31–60", file: "02 / Build the system", title: "Give your ideas a team.", copy: "We set up your AI content team around that voice guide. You bring the ideas; we work through drafts, feedback, and revisions together so the system learns your standards.", outcome: "An AI team trained on your voice and creative direction." },
  { days: "61–90", file: "03 / Make it repeatable", title: "Find a rhythm you can keep.", copy: "We refine the workflow against your real schedule, review what is working, and practice using the system. By the end, you know how to direct the team and judge the output.", outcome: "A content process you can keep using after our work together." },
];
const roles = [
  ["Voice", "Assembles the voiceover."],
  ["Scout", "Finds the right footage."],
  ["QA", "Checks the clips."],
  ["Cuts", "Works on the edit."],
];

export default function ContentCoachingPage() {
  return <>
    <PagePresenceTracker page="content-coaching" /><PageViewTracker />
    <main className={`${styles.engagement} pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]`}>
      <StudioHero file="90-days-to-sound-like-you" eyebrow="01 / THE PROBLEM · FOR FOUNDERS & EXECUTIVES" title={<>A full calendar.<br /><em>A quiet feed.</em></>} description="You have the expertise. But between running the business and leading your team, consistent content keeps slipping. Starting takes too long. Delegating loses your voice. And another generic AI draft isn’t helping.">
        <div className={`${styles.draft} relative`}>
          <WindowBar title="your-next-post.doc" detail="Still in drafts" />
          <div className="p-7 sm:p-9"><span className="studio-eyebrow">YOU HAVE SOMETHING TO SAY.</span><p className={styles.draftWords}>Let’s make<br /><em>room for it.</em></p><div className={styles.draftLines} aria-hidden="true"><i /><i /><i /></div><span className={styles.draftNote}>“I’ll get to it next week.”</span></div>
        </div>
      </StudioHero>

      <section className={`${styles.section} ${styles.credibility}`} aria-labelledby="credibility-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div><p className="studio-eyebrow">02 / BUILT IN MY OWN BUSINESS</p><h2 id="credibility-title">I’ve built the audience.<br /><em>And the system behind it.</em></h2><p>I’m Naya Bere. Software engineer, creator, and founder of The Black Female Engineer. I’ve built a community of 350K+ while creating content and building the business behind it.</p><p>I bring that combination into our work: the creative judgment to find your voice, and the technical depth to build the system that supports it.</p><div className={styles.audience}><strong>350K+</strong><span>people in the community<br />behind The Black Female Engineer</span></div></div>
          <figure className={styles.portrait}><WindowBar title="on-both-sides-of-the-lens.jpg" detail="Naya Bere" /><Image src="/studio/assets/naya-on-set.jpg" alt="Naya on set, seen through the camera filming her" width={1179} height={960} sizes="(max-width: 1024px) 90vw, 480px" /><figcaption>An engineer’s brain. A creator’s eye.</figcaption></figure>
        </div>
        <div className={styles.brands}><span>A few brands I’ve partnered with</span><ul aria-label="Brands Naya has partnered with">{["Microsoft", "Amazon", "OpenAI", "LinkedIn", "Anthropic"].map(brand => <li key={brand}>{brand}</li>)}</ul></div>
      </section>

      <section className={`${styles.section} ${styles.demo}`} aria-labelledby="demo-title">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end mb-10"><div><p className="studio-eyebrow">03 / OPEN THE WORKING FILE</p><h2 id="demo-title">Meet my<br /><em>AI editing team.</em></h2></div><p>This is a working system from my own business. It takes footage and a style reference through to a first cut. The team does the work inside my rules. I make the creative decisions.</p></div>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2.5fr)_1fr] lg:items-center">
          <div className={styles.demoWindow}><WindowBar title="inside-my-ai-team.mp4" detail="51-second walkthrough" /><video controls playsInline preload="metadata" poster="/videos/grok-editor-demo-poster.jpg" aria-label="Watch Naya demonstrate her existing AI video editing team"><source src="/videos/grok-editor-demo.mp4" type="video/mp4" /></video><p className={styles.videoCaption}>Real footage. A working team. My final say.</p></div>
          <div><ol className={styles.roles}>{roles.map(([name,job], i) => <li key={name}><span aria-hidden="true">0{i + 1}</span><div><strong>{name}</strong><p>{job}</p></div></li>)}</ol><p className={styles.demoNote}>Your team is built around your content and your voice. This is what that approach looks like in mine.</p></div>
        </div>
      </section>

      <section className={styles.engagementPlan} aria-labelledby="engagement-title">
        <div className={styles.section}><div className="grid gap-6 lg:grid-cols-2 lg:items-end"><div><p className="studio-eyebrow">04 / THE 90-DAY ENGAGEMENT</p><h2 id="engagement-title">Your voice first.<br /><em>The system follows.</em></h2></div><p>Three months of 1:1 content coaching. We develop your ideas and your presence, then build the AI team that helps you keep showing up.</p></div>
          <ol className="grid gap-6 mt-12 lg:grid-cols-3">{phases.map(phase => <li className={styles.phase} key={phase.days}><WindowBar title={phase.file} detail="90 days" /><div className="p-7"><p className={styles.days}>DAYS <strong>{phase.days}</strong></p><h3>{phase.title}</h3><p>{phase.copy}</p><p className={styles.outcome}>{phase.outcome}</p></div></li>)}</ol>
          <div className={styles.included}><span>THROUGHOUT OUR WORK TOGETHER</span><ul><li>Weekly 1:1 coaching</li><li>A shared support channel</li><li>A monthly results report</li></ul></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.ownership}`} aria-labelledby="ownership-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20"><div><p className="studio-eyebrow">05 / WHAT YOU TAKE WITH YOU</p><h2 id="ownership-title">The engagement ends.<br /><em>The work stays yours.</em></h2><p>You leave with an AI team trained on your voice and a way of creating content that you understand and can direct.</p><p className={styles.ownershipNote}>After the engagement, we can discuss continued system access or monthly review and tuning. Ongoing access and support are scoped separately.</p></div>
          <div className={styles.handoff}><WindowBar title="your-content-system" detail="Yours to build on" /><ul><li><span aria-hidden="true">01</span><div><h3>Your voice guide</h3><p>Your tone, language, and point of view, captured and built into the AI team.</p></div></li><li><span aria-hidden="true">02</span><div><h3>Your trained AI team</h3><p>A system set up around your voice and the way you create, refined through our work together.</p></div></li><li><span aria-hidden="true">03</span><div><h3>Your content and creative direction</h3><p>The ideas and content we develop, plus the judgment and process to keep shaping what comes next.</p></div></li></ul></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.discovery}`} id="discovery-call" aria-labelledby="discovery-title">
        <WindowBar title="your-next-conversation" detail="15 minutes" /><div className="grid gap-9 p-7 sm:p-12 lg:grid-cols-[1.5fr_1fr] lg:items-center"><div><p className="studio-eyebrow">06 / LET’S FIND OUT IF IT FITS</p><h2 id="discovery-title">You have something<br /><em>worth saying.</em></h2><p>Tell me what you want to be known for, what gets in the way, and where you’d like your content to take you. We’ll talk through whether the 90-day engagement is the right fit.</p></div><div className={styles.booking}><span className={styles.calendarIcon} aria-hidden="true">15<small>MINUTES</small></span><DiscoveryCallButton /><p>A conversation with Naya.<br />Choose a time that works for you.</p></div></div>
      </section>
    </main>
  </>;
}
