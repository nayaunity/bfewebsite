import type { Metadata } from "next";
import Image from "next/image";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, WindowBar } from "@/components/studio/StudioChrome";
import PageViewTracker from "./PageViewTracker";
import DiscoveryApplication from "./DiscoveryApplication";
import CommunityStories from "@/components/studio/CommunityStories";
import styles from "./engagement.module.css";

const title = "90-Day Content Coaching for Executives | Naya Bere";
const description = "Turn invisible expertise into a public voice buyers recognize and trust. A 90-day engagement for founders and executives, with content coaching and your own AI team.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/content-coaching" },
  openGraph: { title, description, url: "/content-coaching", type: "website", images: [{ url: "/studio/assets/naya-on-set.jpg", alt: "Naya behind the scenes on a creator shoot" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/studio/assets/naya-on-set.jpg"] },
};

const phases = [
  { days: "01–30", file: "01 / Build your team", title: "Build the team behind your voice.", copy: "We define the buyers you need to reach, the problems you can speak to, and the perspective that sets you apart. Then we build your AI content team around your expertise and brand. Your team begins creating within the first 30 days.", outcome: "A working AI content team, built around your voice and brand." },
  { days: "31–60", file: "02 / Hone what works", title: "Sharpen what earns trust.", copy: "We review published content, audience response, and the business conversations it generates. Together, we hone the ideas, formats, and workflows that communicate your judgment and resonate with the people you need to reach.", outcome: "A clearer point of view and a refined approach grounded in real audience feedback." },
  { days: "61–90", file: "03 / Build for autonomy", title: "Keep your voice working at scale.", copy: "We turn the strongest workflows into a sustainable team that runs autonomously. Your branding, tone of voice, and quality standards are built into its day-to-day process so the content stays consistent as it scales.", outcome: "An autonomous AI content team that keeps your brand and voice consistent." },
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
      <StudioHero file="90-days-to-be-known" eyebrow="01 / THE PROBLEM · FOR FOUNDERS & EXECUTIVES" title={<>Invisible expertise.<br /><em>Visible opportunity.</em></>} description="Your expertise shapes the business. But when it stays inside meetings, the people choosing their next partner may never see it. That is invisible expertise: years of judgment, missing from the conversation that decides who gets considered. We turn it into a consistent public voice, with an AI content team that protects your perspective while you lead."
        footer={<div className={styles.businessCase}>
          <div className={styles.businessIntro}><p className="studio-eyebrow">WHY YOUR VOICE BELONGS OUT THERE</p><h2>Give the right people<br /><em>a reason to choose you.</em></h2><p>Sharing how you think gives buyers a way to judge your expertise before a conversation. Your perspective can travel into the meetings and work chats where your company is being considered.</p></div>
          <div className={styles.evidence}><ol>
            <li><strong>76%</strong><div><h3>Show that you understand the problem.</h3><p>Of B2B decision-makers said thought leadership helped their buying group assess whether a vendor understood their needs.</p></div></li>
            <li><strong>52%</strong><div><h3>Be part of the buying decision.</h3><p>Said it helped their buying group decide which vendor to choose.</p></div></li>
            <li><strong>44%</strong><div><h3>Give buyers something to evaluate.</h3><p>Said poor or absent thought leadership contributed to a vendor being removed from consideration.</p></div></li>
          </ol><p className={styles.researchSource}>Buyer-reported findings from the <a href="https://www.edelman.com/insights/thought-leadership-isnt-just-what-you-say-its-what-people-do-it" target="_blank" rel="noopener noreferrer">2026 Edelman–LinkedIn study ↗</a>, surveying 1,100+ executives across seven countries.</p></div>
          <p className={styles.businessClose}>The cost of invisible expertise is being absent from decisions you could help shape. Our work gives your perspective a recognizable public voice, with an AI team that keeps it consistent.</p>
        </div>}>
        <div className={`${styles.draft} relative`}>
          <WindowBar title="your-point-of-view.doc" detail="Beyond the meeting room" />
          <div className="p-7 sm:p-9"><span className="studio-eyebrow">YOUR EXPERTISE HAS BUSINESS VALUE.</span><p className={styles.draftWords}>Your thinking.<br /><em>Working beyond the room.</em></p><div className={styles.draftLines} aria-hidden="true"><i /><i /><i /></div><span className={styles.draftNote}>Trust starts before the introduction.</span></div>
        </div>
      </StudioHero>

      <section className={`${styles.section} ${styles.credibility}`} aria-labelledby="credibility-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div><p className="studio-eyebrow">02 / BUILT IN MY OWN BUSINESS</p><h2 id="credibility-title">I’ve built the audience.<br /><em>And the system behind it.</em></h2><p>I’m Naya Bere. Software engineer, creator, and founder of The Black Female Engineer. I’ve built a community of 350K+ while creating content and building the business behind it.</p><p>I bring that combination into our work: the creative judgment to make your expertise clear and distinctive, and the technical depth to build a team that represents it consistently.</p><div className={styles.audience}><strong>350K+</strong><span>people in the community<br />behind The Black Female Engineer</span></div></div>
          <figure className={styles.portrait}><WindowBar title="on-both-sides-of-the-lens.jpg" detail="Naya Bere" /><Image src="/studio/assets/naya-on-set.jpg" alt="Naya on set, seen through the camera filming her" width={1179} height={960} sizes="(max-width: 1024px) 90vw, 480px" /><figcaption>An engineer’s brain. A creator’s eye.</figcaption></figure>
        </div>
        <div className={styles.brands}><span>A few brands I’ve partnered with</span><ul aria-label="Brands Naya has partnered with">{["Microsoft", "Amazon", "OpenAI", "LinkedIn", "Anthropic"].map(brand => <li key={brand}>{brand}</li>)}</ul></div>
      </section>

      <section className={`${styles.section} ${styles.demo}`} aria-labelledby="demo-title">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end mb-10"><div><p className="studio-eyebrow">03 / OPEN THE WORKING FILE</p><h2 id="demo-title">The team behind<br /><em>a consistent public voice.</em></h2></div><p>This is the AI editing team I use in my own business. It turns footage and a style reference into a first cut, working within my creative rules. The system handles production so my judgment stays at the center of what I publish.</p></div>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2.5fr)_1fr] lg:items-center">
          <div className={styles.demoWindow}><WindowBar title="inside-my-ai-team.mp4" detail="51-second walkthrough" /><video controls playsInline preload="metadata" poster="/videos/grok-editor-demo-poster.jpg" aria-label="Watch Naya demonstrate her existing AI video editing team"><source src="/videos/grok-editor-demo.mp4" type="video/mp4" /></video><p className={styles.videoCaption}>Real footage. A working team. My final say.</p></div>
          <div><ol className={styles.roles}>{roles.map(([name,job], i) => <li key={name}><span aria-hidden="true">0{i + 1}</span><div><strong>{name}</strong><p>{job}</p></div></li>)}</ol><p className={styles.demoNote}>Your team is built around your content and your voice. This is what that approach looks like in mine.</p></div>
        </div>
        <CommunityStories placement="workflow" />
      </section>

      <section className={styles.engagementPlan} aria-labelledby="engagement-title">
        <div className={styles.section}><div className="grid gap-6 lg:grid-cols-2 lg:items-end"><div><p className="studio-eyebrow">04 / THE 90-DAY ENGAGEMENT</p><h2 id="engagement-title">Build your team.<br /><em>Scale your point of view.</em></h2></div><p>Three months of 1:1 content coaching to turn your expertise into a sustained public presence. We build your AI team in the first month, hone what works in the second, and establish autonomous operations with consistent branding and voice in the third.</p></div>
          <ol className="grid gap-6 mt-12 lg:grid-cols-3">{phases.map(phase => <li className={styles.phase} key={phase.days}><WindowBar title={phase.file} detail="90 days" /><div className="p-7"><p className={styles.days}>DAYS <strong>{phase.days}</strong></p><h3>{phase.title}</h3><p>{phase.copy}</p><p className={styles.outcome}>{phase.outcome}</p></div></li>)}</ol>
          <div className={styles.included}><span>THROUGHOUT OUR WORK TOGETHER</span><ul><li>Weekly 1:1 coaching</li><li>A shared support channel</li><li>A monthly results report</li></ul></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.ownership}`} aria-labelledby="ownership-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20"><div><p className="studio-eyebrow">05 / WHAT YOU TAKE WITH YOU</p><h2 id="ownership-title">Your voice. Your system.<br /><em>A business asset.</em></h2><p>You leave with an autonomous AI content team trained on your voice, with your branding and quality standards built into how it works.</p><p className={styles.ownershipNote}>After the engagement, we can discuss continued system access or monthly review and tuning. Ongoing access and support are scoped separately.</p></div>
          <div className={styles.handoff}><WindowBar title="your-content-system" detail="Yours to build on" /><ul><li><span aria-hidden="true">01</span><div><h3>Your voice guide</h3><p>Your positioning, tone, language, and point of view, captured and built into the AI team.</p></div></li><li><span aria-hidden="true">02</span><div><h3>Your trained AI team</h3><p>A team built in the first month, refined through real content, and set up to run autonomously while keeping your brand and voice consistent.</p></div></li><li><span aria-hidden="true">03</span><div><h3>Your content and creative direction</h3><p>The ideas and content we develop, plus the judgment and process to keep shaping what comes next.</p></div></li></ul></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.discovery}`} id="discovery-call" aria-labelledby="discovery-title">
        <WindowBar title="your-next-conversation" detail="Start with fit" /><div className="grid gap-9 p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-start"><div><p className="studio-eyebrow">06 / LET’S FIND OUT IF IT FITS</p><h2 id="discovery-title">Put your perspective<br /><em>to work for your business.</em></h2><p>Ready to build a public voice that supports the business you’re building? Start with a few questions about your goals and readiness. If there’s a fit, you’ll be invited to book a discovery call with me.</p><p className={styles.applicationNote}>This engagement is for founders and executives ready to invest in the work and begin within the next 14 days.</p></div><DiscoveryApplication /></div>
      </section>
    </main>
  </>;
}
