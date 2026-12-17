import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, WindowBar } from "@/components/studio/StudioChrome";
import { communityStories } from "@/components/studio/community-stories";
import { StoryCard } from "@/components/studio/StoryCard";
import styles from "@/components/studio/offer-pages.module.css";
import { AdvisoryDownload, advisoryPdf } from "@/components/studio/AdvisoryDownload";
import DiscoveryApplication from "./DiscoveryApplication";
import PageViewTracker from "./PageViewTracker";
import ProposalForm from "../workshops/WorkshopProposal";
import css from "./advisory.module.css";

const title = "Executive Content Advisory | Naya Bere";
const description = "Private 1:1 advisory for founders and executives. In 90 days, we turn your expertise into a public voice buyers recognize and build the AI content team behind it.";
const stagePhoto = {
  url: "/images/naya-bere-on-stage.jpg", width: 3000, height: 2000,
  alt: "Naya Bere speaking on stage with both hands raised as she explains a point",
};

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
    title: "Build your AI team",
    description: "We audit your public presence, identify the buyers you want to reach and define your voice. Then we build your AI content team and put it to work on its first drafts within 30 days.",
    handoff: [
      "A social audit and baseline assessment",
      "Your positioning and voice guide",
      "A working AI team trained on approved material"
    ]
  },
  {
    month: "Month 2",
    title: "Refine what works",
    description: "We review the questions, responses and business conversations your content generates. We use that evidence to refine the topics, formats and language that best communicate your judgment.",
    handoff: [
      "A review of audience response and business signals",
      "Tested topics and formats",
      "A refined drafting and approval process"
    ]
  },
  {
    month: "Month 3",
    title: "Hand over the system",
    description: "We build your voice, brand and quality standards into daily production so the AI team can run routine work independently. You and your team keep final editorial approval.",
    handoff: [
      "A publishing and measurement plan",
      "Your operating playbook and agreed configurations",
      "A team ready to run the process without me"
    ]
  }
];

const support = [
  "Weekly 1:1 strategy and implementation sessions with Naya",
  "A shared support channel and monthly progress reports",
  "Your positioning, content strategy and voice guide",
  "An AI content team and a knowledge base built from your approved sources",
  "The content we create together and your review and approval standards",
  "Your operating playbook, agreed configurations and handover"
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

function Actions() {
  return <div className={css.actions}>
    <a className="studio-action" href="#discovery-call">Apply for a discovery call <span aria-hidden="true">↗</span></a>
    <AdvisoryDownload />
  </div>;
}

export default function ExecutiveAdvisory() {
  const stories = communityStories.filter(story => story.id === "workflow" || story.id === "teaching");
  return <>
    <PagePresenceTracker page="executive-advisory" />
    <PageViewTracker />
    <main className={`${styles.page} ${css.advisory}`}>
      <StudioHero file="executive-advisory" eyebrow="1:1 WITH NAYA BERE / 90 DAYS"
        title={<>Executive<br /><em>Content Advisory</em></>}
        description="Build your influence. Keep your time."
        footer={<dl className={css.facts}>
          {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>}>
        <div className={css.intro}>
          <p>{description}</p>
          <p>Your best thinking often stays in meetings. We bring it to the people weighing their next business decision, in your voice and on your schedule.</p>
          <Actions />
        </div>
        <a className={css.folder} download href={advisoryPdf} aria-label="Download the Executive Content Advisory one-pager (PDF)">
          <Image src="/downloads/executive-advisory/v2/brief-preview.jpg" alt="" width={696} height={900} priority unoptimized />
          <span className={css.pocket}><span aria-hidden="true">↓</span></span>
          <span className={css.fileName}>Executive Content Advisory.pdf</span>
        </a>
      </StudioHero>

      <nav className={`${styles.wrap} ${styles.jumpNav}`} aria-label="Advisory sections">
        <a href="#naya">Why Naya</a><a href="#workflow">How it works</a>
        {stories.length > 0 && <a href="#testimonials">Testimonials</a>}
        <a href="#engagement">Three-month plan</a><a href="#included">What you keep</a>
        <a href="#fit">Who it’s for</a><a href="#agencies">For agencies</a>
        <a href="#faq">FAQs</a><a href="#discovery-call">Apply ↗</a>
      </nav>

      <div className={`${styles.wrap} ${styles.section} ${css.split}`}>
        <div>
          <p className="studio-eyebrow">The business case</p>
          <h2 className={styles.heading}>What does invisible expertise <em>cost you?</em></h2>
          <p>Buyers are evaluating your company before you meet them. A post explaining a tradeoff you faced or a decision you made gives them something concrete to share when your name comes up.</p>
        </div>
        <div className={css.evidence}>
          <ol>
            <li><strong>76%</strong><div><h3>Show that you understand the problem.</h3><p>Of B2B decision-makers said thought leadership helped their buying group assess whether a vendor understood their needs.</p></div></li>
            <li><strong>52%</strong><div><h3>Be part of the buying decision.</h3><p>Said it helped their buying group decide which vendor to choose.</p></div></li>
            <li><strong>44%</strong><div><h3>Give buyers something to evaluate.</h3><p>Said poor or absent thought leadership contributed to a vendor being removed from consideration.</p></div></li>
          </ol><p className={styles.source}>Buyer-reported findings from the <a href="https://www.edelman.com/insights/thought-leadership-isnt-just-what-you-say-its-what-people-do-it" target="_blank" rel="noopener noreferrer">2026 Edelman–LinkedIn study ↗</a>, surveying 1,100+ executives across seven countries.</p>
        </div>
      </div>

      <section id="naya" className={styles.paperBand}>
        <div className={`${styles.wrap} ${styles.section} ${css.bio}`}>
          <figure className={css.stagePhoto}>
            <WindowBar title="naya-bere-on-stage.jpg" detail="The founder" />
            <Image src={stagePhoto.url} alt={stagePhoto.alt} width={stagePhoto.width} height={stagePhoto.height}
              sizes="(max-width: 600px) 87vw, (max-width: 800px) 520px, (max-width: 1300px) 41vw, 520px" />
          </figure>
          <div><p className="studio-eyebrow">Why Naya</p>
            <h2 id="credibility-title" className={styles.heading}>Built in my business.<br /><em>Adapted to yours.</em></h2>
            <p>I’m Naya Bere, a former software engineer, founder of The Black Female Engineer and creator reaching a community of 350K+ across platforms. I’ve built and operated AI content systems inside my own media business, combining technical implementation with firsthand experience developing a public voice.</p>
            <p>My brand partners include Microsoft, Amazon, OpenAI, LinkedIn and Anthropic.</p>
            <a href="#workflow" className={styles.textLink}>See my AI editing team at work ↓</a>
          </div>
        </div>
      </section>

      <section id="workflow">
        <div className={css.workflow}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={css.split}>
              <div><p className="studio-eyebrow">Inside my AI team</p>
                <h2 id="demo-title" className={styles.heading}>Real footage.<br /><em>My final say.</em></h2>
                <p>Watch my AI team find footage, assemble a voiceover, check the clips and put together a first cut. I review the edit before anything goes out.</p>
                <p>We build your team around the material you already have, from a recorded interview to a draft of a keynote.</p>
              </div>
              <figure className={css.demo}>
                <WindowBar title="inside-my-ai-team.mp4" detail="51 seconds" />
                <video controls playsInline preload="metadata" poster="/videos/grok-editor-demo-poster.jpg" aria-label="Watch Naya demonstrate her existing AI video editing team"><source src="/videos/grok-editor-demo.mp4" type="video/mp4" /></video>
              </figure>
            </div>
            <figure className={css.process}>
              <WindowBar title="your-content-workflow" detail="From idea to approval" />
              <ol>{["Your expertise", "AI-assisted drafting", "Human review", "Approved content"].map((step, i) =>
                <li key={step}><span aria-hidden="true">0{i + 1}</span>{step}</li>
              )}</ol>
              <figcaption>You remain the source of the ideas and the final authority on what represents you.</figcaption>
            </figure>
          </div>
        </div>
        {stories.length > 0 && <div className={`${styles.wrap} ${styles.section}`} id="testimonials">
          <p className="studio-eyebrow">Community testimonials</p>
          <h2 className={styles.heading}>What people <em>put to work.</em></h2>
          <p className={styles.lead}>Members of my AI education community share what they’ve put into practice.</p>
          <div className={css.stories}>{stories.map(story => <StoryCard key={story.id} story={story} />)}</div>
        </div>}
      </section>

      <section className={styles.paperBand} id="engagement">
        <div className={`${styles.wrap} ${styles.section}`}>
          <p className="studio-eyebrow">The engagement</p>
          <h2 id="engagement-title" className={styles.heading}>From strategy to a system <em>you can operate.</em></h2>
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

      <section>
        <div id="included" className={`${styles.wrap} ${styles.section}`}>
          <p className="studio-eyebrow">What’s included</p>
          <h2 id="ownership-title" className={styles.heading}>Your voice. Your system.<br /><em>A business asset.</em></h2>
          <ul className={`${css.list} ${css.support}`}>{support.map(item => <li key={item}>{item}</li>)}</ul>
          <div className={css.actions}><AdvisoryDownload /></div>
        </div>

        <div id="fit" className={`${styles.wrap} ${styles.section} ${css.split}`}>
          <div><p className="studio-eyebrow">Who this is for</p>
            <h2 className={styles.heading}>Is this the <em>right fit?</em></h2>
            <p>This is best suited to leaders with a clear business, industry or professional perspective to share and the willingness to participate in strategy and review.</p>
            <p>We focus on building your team’s process. Posting services and viral growth guarantees are outside the scope.</p>
          </div>
          <ul className={css.list}>{audience.map(item => <li key={item}>{item}</li>)}</ul>
        </div>

        <div id="agencies" className={`${styles.wrap} ${css.agencies} ${css.split}`}>
          <div><p className="studio-eyebrow">For communications teams and agencies</p>
            <h2 className={styles.heading}>Built to complement <em>the work you already do.</em></h2>
          </div>
          <div><p>We can work alongside your existing PR, marketing and communications partners, aligning the system with their positioning, brand guidelines and approval processes.</p><p>For agency-introduced engagements, the agency retains its client relationship. Scope, communication and any follow-on work are coordinated with the originating agency.</p>
            <a className={styles.textLink} href="#proposal">Request a proposal for an executive ↗</a>
          </div>
        </div>

        <div className={`${styles.wrap} ${styles.section} ${css.practical}`} id="faq">
          <div><p className="studio-eyebrow">Frequently asked questions</p>
            <h2 className={styles.heading}>The practical <em>details.</em></h2></div>
          <div className={styles.faq}>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section id="discovery-call" aria-label="Get started with Executive Content Advisory" className={styles.wrap}>
        <div id="proposal" className={`${css.proposal} ${css.agencyRequest}`}>
          <div>
            <p className="studio-eyebrow">For agencies and communications teams</p>
            <h2 className={styles.heading}>Request an <em>advisory proposal.</em></h2>
            <p className={styles.lead}>Tell me about the executive’s goals, timing and existing support. I’ll work with the referring partner on scope and next steps.</p>
            <a className={styles.textLink} href="#discovery-call">Applying for yourself? Check your fit ↗</a>
            <p>Exploring training for a leadership team?<br /><Link className={styles.textLink} href="/workshops">View executive workshops ↗</Link></p>
          </div>
          <ProposalForm kind="advisory" />
        </div>
        <div className={`${css.proposal} ${css.discovery}`}>
          <div>
            <p className="studio-eyebrow">1:1 Executive Content Advisory</p>
            <h2 id="discovery-title" className={styles.heading}>Let’s make your expertise <em>visible.</em></h2>
            <p className={styles.lead}>Ready to invest in your public voice and start within 14 days? Answer a few questions to see if a discovery call is the right next step.</p>
            <AdvisoryDownload />
            <p>Coordinating on behalf of an executive?<br /><a className={styles.textLink} href="#proposal">Request an advisory proposal ↗</a></p>
          </div>
          <DiscoveryApplication />
        </div>
      </section>
    </main>
  </>;
}
