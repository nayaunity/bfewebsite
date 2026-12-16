import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, WindowBar } from "@/components/studio/StudioChrome";
import { communityStories } from "@/components/studio/community-stories";
import { StoryCard } from "@/components/studio/StoryCard";
import styles from "@/components/studio/offer-pages.module.css";
import ProposalForm from "../workshops/WorkshopProposal";
import css from "./advisory.module.css";

const title = "Executive AI Content Advisory | Naya Bere";
const description = "A private, three-month engagement for founders and executives who want to become recognized voices in their industries, without managing the day-to-day demands of content production.";
const stagePhoto = {
  url: "/images/naya-bere-on-stage.jpg", width: 3000, height: 2000,
  alt: "Naya Bere speaking on stage with both hands raised as she explains a point",
};
const pdf = "/downloads/executive-advisory/v1/Naya_Bere_Executive_AI_Content_Advisory.pdf";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/executive-advisory" },
  openGraph: {
    title, description, url: "/executive-advisory", type: "website",
    images: [stagePhoto],
  },
  twitter: { card: "summary_large_image", title, description, images: [stagePhoto] },
};

const facts = [
  [
    "Three months",
    "Strategy, implementation and optimization"
  ],
  [
    "One-to-one",
    "Weekly private working sessions"
  ],
  [
    "Your system",
    "A workflow built around your voice and team"
  ]
];

const phases = [
  {
    month: "Month 1",
    title: "Define your voice",
    description: "We audit your public presence, identify the audiences you need to reach and extract the perspectives that make your expertise valuable. We establish what you should be known for and how that translates into content.",
    handoff: [
      "Executive social audit and baseline assessment",
      "Audience, positioning and content strategy",
      "Voice profile, editorial boundaries and approved source-material plan"
    ]
  },
  {
    month: "Month 2",
    title: "Build your AI content system",
    description: "We configure a personalized workflow that captures your ideas, uses approved source material to produce drafts in your voice, and routes them through human review. We work with your existing tools and communications team wherever possible.",
    handoff: [
      "Personalized AI content workflow and reusable configurations",
      "Organized knowledge base of approved examples and perspectives",
      "Drafting, review and approval process tested with your content"
    ]
  },
  {
    month: "Month 3",
    title: "Make it sustainable",
    description: "We evaluate how the system performs, refine it based on real usage, and document a repeatable operating process for you and your team.",
    handoff: [
      "Refined content workflow and operating playbook",
      "Publishing cadence, measurement framework and next-quarter plan",
      "Handover of agreed configurations and documentation"
    ]
  }
];

const support = [
  "Weekly private strategy and implementation sessions",
  "A personalized executive positioning and voice strategy",
  "An AI-supported content workflow built around approved tools and source material",
  "A shared communication channel for ongoing questions and implementation support",
  "Collaboration with your existing communications or PR team, where relevant",
  "Monthly progress reviews and documented recommendations",
  "System documentation and handover"
];

const audience = [
  "Founders who want their visibility to support their company’s reputation and business development.",
  "C-suite executives with deep expertise and limited time to create content.",
  "Industry leaders who want a consistent public presence without losing their authentic voice.",
  "Communications teams looking to establish a repeatable executive content process."
];

const faq = [
  [
    "Will I need to learn to code?",
    "No. We select and configure workflows around your needs, existing tools and level of technical comfort."
  ],
  [
    "Will AI publish content without my approval?",
    "No. The system is designed around an agreed human review and approval process. We do not enable autonomous publishing by default."
  ],
  [
    "Can my communications team participate?",
    "Yes. Where appropriate, we collaborate with the team responsible for executive communications and content approvals."
  ],
  [
    "What content formats are supported?",
    "We agree on priorities at the start of the engagement. LinkedIn posts, newsletters and other thought leadership formats can be considered based on your goals, approved tools and delivery scope."
  ],
  [
    "What happens after three months?",
    "You receive the agreed configurations, documentation and operating playbook. Ongoing optimization support may be scoped separately if needed. Access, subscriptions, ownership and third-party tool dependencies will be agreed before implementation."
  ],
  [
    "How is the engagement priced?",
    "The investment is outlined in a tailored proposal after discussing your objectives, team, existing workflows and implementation needs."
  ]
];

function Download() {
  return <a className={styles.textLink} href={pdf} download>Download advisory brief (PDF) <span aria-hidden="true">↓</span></a>;
}

function Actions() {
  return <div className={css.actions}>
    <a className="studio-action" href="#proposal">Request a private advisory proposal <span aria-hidden="true">↗</span></a>
    <Download />
  </div>;
}

export default function ExecutiveAdvisory() {
  const stories = communityStories.filter(story => story.id === "workflow" || story.id === "teaching");
  return <>
    <PagePresenceTracker page="executive-advisory" />
    <main className={`${styles.page} ${css.advisory}`}>
      <StudioHero file="executive-advisory" eyebrow="PRIVATE EXECUTIVE ADVISORY"
        title={<>Executive AI<br /><em>Content Advisory</em></>}
        description="Build your influence. Keep your time."
        footer={<dl className={css.facts}>
          {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>}>
        <div className={css.intro}>
          <p>{description}</p>
          <p>Together, we’ll turn your expertise into a distinctive public point of view and build an AI-supported content system around your voice, schedule and business goals.</p>
          <Actions />
        </div>
        <a className={css.folder} download href={pdf} aria-label="Download the one-page executive advisory PDF">
          <Image src="/downloads/executive-advisory/v1/brief-preview.jpg" alt="" width={696} height={900} priority unoptimized />
          <span className={css.pocket}><span aria-hidden="true">↓</span></span>
          <span className={css.fileName}>Executive advisory.pdf</span>
        </a>
      </StudioHero>

      <nav className={`${styles.wrap} ${styles.jumpNav}`} aria-label="Advisory sections">
        <a href="#engagement">Three-month plan</a><a href="#included">What’s included</a>
        <a href="#workflow">How it works</a><a href="#fit">Who it’s for</a>
        <a href="#naya">Why Naya</a>{stories.length > 0 && <a href="#testimonials">Testimonials</a>}
        <a href="#agencies">For agencies</a><a href="#faq">FAQs</a><a href="#proposal">Request a proposal ↗</a>
      </nav>

      <section className={`${styles.wrap} ${styles.section} ${css.split}`}>
        <div>
          <p className="studio-eyebrow">The business case</p>
          <h2 className={styles.heading}>Your expertise should be working <em>even when you’re not creating content.</em></h2>
          <p>Your perspective is an asset to your business. But between leading a company, managing a team and making decisions, regularly translating that expertise into content can become another job.</p>
        </div>
        <div>
          <h3 className={css.listTitle}>This engagement is designed to help you</h3>
          <ul className={css.list}>
            <li>Build a recognizable public point of view around the problems your business solves.</li>
            <li>Create a consistent content practice that fits your existing responsibilities.</li>
            <li>Reduce repetitive drafting and production work using AI.</li>
            <li>Equip your communications team to produce content that sounds like you, with clear review and approval standards.</li>
          </ul>
        </div>
      </section>

      <section className={styles.paperBand} id="engagement">
        <div className={`${styles.wrap} ${styles.section}`}>
          <p className="studio-eyebrow">The engagement</p>
          <h2 className={styles.heading}>From strategy to a system <em>you can operate.</em></h2>
          <ol className={css.months}>
            {phases.map(phase => <li key={phase.month}>
              <p className={css.month}>{phase.month}</p>
              <h3>{phase.title}</h3>
              <p>{phase.description}</p>
              <div><h4>You leave with</h4><ul>{phase.handoff.map(item => <li key={item}>{item}</li>)}</ul></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section id="included" className={`${styles.wrap} ${styles.section}`}>
        <p className="studio-eyebrow">What’s included</p>
        <h2 className={styles.heading}>The support to <em>make it work.</em></h2>
        <ul className={`${css.list} ${css.support}`}>{support.map(item => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className={css.workflow} id="workflow">
        <div className={`${styles.wrap} ${styles.section}`}>
          <div className={css.split}>
            <div><p className="studio-eyebrow">What makes it different</p>
              <h2 className={styles.heading}>More than content.<br /><em>The infrastructure behind it.</em></h2>
            </div>
            <div><p>Instead of relying solely on an external team to write on your behalf, you develop a repeatable process that captures your expertise, preserves your voice and helps your team turn it into content.</p><p>The goal is a system you and your team can continue operating after the engagement ends.</p></div>
          </div>
          <figure className={css.process}>
            <WindowBar title="your-content-workflow" detail="From idea to approval" />
            <ol>{["Your expertise","AI-assisted drafting","Human review","Approved content"].map((step, i) =>
              <li key={step}><span aria-hidden="true">0{i + 1}</span>{step}</li>
            )}</ol>
            <figcaption>You remain the source of the ideas and the final authority on what represents you. AI supports the production process.</figcaption>
          </figure>
        </div>
      </section>

      <section id="fit" className={`${styles.wrap} ${styles.section} ${css.split}`}>
        <div><p className="studio-eyebrow">Who this is for</p>
          <h2 className={styles.heading}>Is this the <em>right fit?</em></h2>
          <p>This is best suited to leaders with a clear business, industry or professional perspective to share and the willingness to participate in strategy and review.</p>
          <p>We focus on building your team’s process. Posting services and viral growth guarantees are outside the scope.</p>
        </div>
        <ul className={css.list}>{audience.map(item => <li key={item}>{item}</li>)}</ul>
      </section>

      <section id="naya" className={styles.paperBand}>
        <div className={`${styles.wrap} ${styles.section} ${css.bio}`}>
          <figure className={css.stagePhoto}>
            <WindowBar title="naya-bere-on-stage.jpg" detail="The founder" />
            <Image src={stagePhoto.url} alt={stagePhoto.alt} width={stagePhoto.width} height={stagePhoto.height}
              sizes="(max-width: 600px) 87vw, (max-width: 800px) 520px, (max-width: 1300px) 41vw, 520px" />
          </figure>
          <div><p className="studio-eyebrow">Why Naya</p>
            <h2 className={styles.heading}>Built in my business.<br /><em>Adapted to yours.</em></h2>
            <p>I’m Naya Bere, a former software engineer, founder of The Black Female Engineer and creator reaching a community of more than 350,000 people across platforms. I’ve built and operated AI content systems inside my own media business, combining technical implementation with firsthand experience developing a public voice.</p>
            <p>My approach combines executive positioning, content strategy and practical AI implementation.</p>
            <Link href="/ai-video-editor-workshop" className={styles.textLink}>See my AI editing team at work ↗</Link>
          </div>
        </div>
      </section>

      {stories.length > 0 && <section className={`${styles.wrap} ${styles.section}`} id="testimonials">
        <p className="studio-eyebrow">Community testimonials</p>
        <h2 className={styles.heading}>The methodology <em>in practice.</em></h2>
        <p className={styles.lead}>Members of my AI education community share what they’ve put into practice.</p>
        <div className={css.stories}>{stories.map(story => <StoryCard key={story.id} story={story} />)}</div>
      </section>}

      <section id="agencies" className={`${styles.wrap} ${css.agencies} ${css.split}`}>
        <div><p className="studio-eyebrow">For communications teams and agencies</p>
          <h2 className={styles.heading}>Built to complement <em>the work you already do.</em></h2>
        </div>
        <div><p>We can work alongside your existing PR, marketing and communications partners, aligning the system with their positioning, brand guidelines and approval processes.</p><p>For agency-introduced engagements, the agency retains its client relationship. Scope, communication and any follow-on work are coordinated with the originating agency.</p>
          <a className={styles.textLink} href="#proposal">Request a private advisory proposal ↗</a>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.section} ${css.practical}`} id="faq">
        <div><p className="studio-eyebrow">Frequently asked questions</p>
          <h2 className={styles.heading}>The practical <em>details.</em></h2></div>
        <div className={styles.faq}>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section className={`${styles.wrap} ${css.proposal}`} id="proposal">
        <div><p className="studio-eyebrow">Private executive advisory</p>
          <h2 className={styles.heading}>Let’s make your expertise <em>visible.</em></h2>
          <p className={styles.lead}>Tell me what you want to be known for, who you want to reach and what currently makes it difficult to create content. We’ll determine whether a private advisory engagement is the right fit.</p>
          <Download />
          <p>Exploring training for a leadership team?<br /><Link className={styles.textLink} href="/workshops">View executive workshops ↗</Link></p>
        </div>
        <ProposalForm kind="advisory" />
      </section>
    </main>
  </>;
}
