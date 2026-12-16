import Link from "next/link";
import Image from "next/image";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, StudioWindow, WindowBar } from "@/components/studio/StudioChrome";
import ShareBrief from "@/components/studio/ShareBrief";
import styles from "@/components/studio/offer-pages.module.css";
import CommunityStories from "@/components/studio/CommunityStories";
import { communityStories } from "@/components/studio/community-stories";
import WorkshopProposal from "./WorkshopProposal";
import css from "./workshops.module.css";
import PageViewTracker from "./PageViewTracker";

const title = "AI-Powered Executive Thought Leadership Training | Naya Bere";
const description = "A private or group four-hour workshop for executives, leadership teams, agency clients and VC portfolios. Explore the agenda, download the brief and request a proposal.";
export const metadata = {
  title, description, alternates: { canonical: "/workshops" },
  openGraph: { title, description, url: "/workshops", type: "website", images: [{ url: "/images/naya-workshop-participants.png", width: 1179, height: 655, alt: "Naya Bere leading an AI workshop with participants raising their hands" }] },
  twitter: { card: "summary_large_image" as const, title, description, images: ["/images/naya-workshop-participants.png"] },
};

const agenda = [
  ["00:00–00:30", "Decide what they should be known for.", "Connect each leader’s expertise to a buyer, a business priority, and a point of view worth taking into the market.", "Positioning & audience map"],
  ["00:30–01:15", "See what the market sees.", "Work through individual social audits: profile clarity, credibility, content, and the gaps between their expertise and their public presence.", "Three priorities from the social audit"],
  ["01:15–02:00", "Turn judgment into a useful story.", "Extract ideas from real decisions, questions, and experience. Draft a perspective that sounds like the person behind the title.", "A voice brief & a first post draft"],
  ["02:00–02:15", "Take a breath.", "A short break before the build session.", "Room to think"],
  ["02:15–03:15", "Put AI to work without losing the voice.", "See my working AI team, then use a guided workflow to turn approved source material into content drafts. Practice reviewing for accuracy, voice, and brand fit.", "A reusable workflow & three drafts in total"],
  ["03:15–04:00", "Make the next 30 days happen.", "Choose a realistic publishing rhythm, assign review ownership, and decide which signals will tell the team what is working.", "A 30-day editorial plan & review checklist"],
];
const deliverables = [
  ["An individual social audit", "A written assessment of each participant’s public presence, with three priorities tied to their audience and business goals."],
  ["A clearer point of view", "A positioning statement, priority audience, and three content themes grounded in their actual expertise."],
  ["A voice brief", "Examples, language preferences, and boundaries that help a colleague or AI system preserve the leader’s perspective."],
  ["Three content drafts", "Work developed during the session from the participant’s own ideas, ready for their normal review process."],
  ["An AI-supported workflow", "A repeatable path from source material to draft to human approval, using tools the organization permits."],
  ["A 30-day execution plan", "Publishing priorities, a named review owner, and a small set of measures the team can review together."],
];

const overview = [
  ["Duration", "4-hour working session"],
  ["Participants", "Executives, founders & leadership teams"],
  ["Format", "Private or group training"],
  ["Takeaways", "6 personalized deliverables"],
];

const outcomes = [
  "Build authority and visibility among the audiences that matter to the business.",
  "Translate executive expertise into useful insights for customers, prospects and industry peers.",
  "Reduce repetitive drafting and content-production work with an AI-supported process.",
  "Establish a consistent publishing rhythm and a clear human approval owner.",
  "Create a foundation for stronger media, speaking and business development opportunities.",
];

const workflow = [
  ["Capture", "Start with approved notes, a conversation or an interview with the executive."],
  ["Draft", "AI uses the leader’s voice brief and source material to draft posts for their audience."],
  ["Review", "A designated person checks accuracy, voice, confidentiality and brand fit."],
  ["Approve", "The communications lead signs off. Approved content moves through the usual publishing process."],
];

function BriefDownload() {
  return <a className={`${styles.textLink} ${css.download}`} download href="/downloads/workshops/v3/Naya_Bere_Executive_Thought_Leadership_Workshop.pdf?rev=2">Download workshop brief (PDF) <span aria-hidden="true">↓</span></a>;
}

function WorkshopActions() {
  return <div className={css.actions}>
    <a className="studio-action" href="#proposal">Request a workshop proposal <span aria-hidden="true">↗</span></a>
    <BriefDownload />
  </div>;
}

export default function WorkshopsPage() {
  return <>
    <PagePresenceTracker page="workshops" /><PageViewTracker />
    <main className={`${styles.page} ${styles.workshopPage} ${css.workshops}`}>
      <StudioHero
        file="the-workshop-brief"
        eyebrow="AI-POWERED EXECUTIVE THOUGHT LEADERSHIP TRAINING"
        title={<>Their expertise.<br /><em>Out in the world.</em></>}
        description="Help your executives become recognized voices in their industry without turning content creation into a second job. This hands-on workshop gives leaders a clear public point of view, a personalized content strategy and an AI-supported workflow that fits the way they already work."
      >
        <div className={css.overview}>
          <WorkshopActions />
          <dl>{overview.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p>Tailored to your organization’s communications goals and approved AI tools.</p>
        </div>
        <figure className={styles.workshopPhoto}>
          <WindowBar title="inside-the-workshop" detail="In the room" />
          <Image src="/images/naya-workshop-participants.png" alt="Naya leading an AI workshop as participants raise their hands, with laptops open across the room" width={1179} height={655} unoptimized priority />
          <figcaption>Naya Bere leading a hands-on AI workshop.</figcaption>
        </figure>
        <section className={css.proof}>
          <div>
            <h2>Built in my business.<br /><em>Taught in yours.</em></h2>
            <p>I’m Naya Bere, a former software engineer, founder of The Black Female Engineer and creator reaching a community of 350K+. I built an AI-supported content production team inside my own media business. In this workshop, I show leaders how to apply those same principles to their expertise, voice and communications goals.</p>
          </div>
          <ul>
            <li><strong>350K+</strong> community across platforms</li>
            <li>AI systems operator and media business founder</li>
            <li>Speaker with <Link href="/brand-partnerships#speaking">Microsoft</Link> and TikTok, and keynote speaker at <Link href="/talks/content-to-company">Content to Company</Link></li>
          </ul>
        </section>
      </StudioHero>

      <div className={styles.wrap}>
        <nav className={styles.jumpNav} aria-label="Workshop brief sections">
          <a href="#why">Why it matters</a><a href="#formats">Training formats</a>
          <a href="#agenda">Agenda</a><a href="#workflow">AI workflow</a><a href="#audit">Sample audit</a>
          <a href="#deliverables">Deliverables</a>
          {communityStories.length > 0 && <a href="#testimonials">Testimonials</a>}
          <a href="#planning">Planning details</a><a href="#forward">Forward this brief ↗</a>
        </nav>
        <section id="why" className={styles.section}>
          <p className="studio-eyebrow">THE BUSINESS CASE</p>
          <h2 className={`${styles.heading} ${styles.workshopBusinessHeading}`}>A title tells people what you do.<br /><em>A distinct perspective shows them how you think.</em></h2>
          <div className={css.business}>
            <div>
              <p className={styles.lead}>That matters when customers are deciding whose judgment to trust, which company to consider, and what to share with their buying group.</p>
              <p className="mt-5 leading-7">We work on the gap between what a leader knows and what the market can actually see. AI makes the process repeatable. The expertise stays theirs.</p>
              <h3>Why this matters to the business.</h3>
              <p>The workshop is designed to help leaders and communications teams:</p>
              <ul>{outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
            </div>
            <aside className={styles.fact}>
              <strong>52%</strong>
              <p>of B2B decision-makers said thought leadership shared or discussed within their buying group helped the group choose a vendor.</p>
              <div className={styles.source}><a href="https://www.edelman.com/insights/thought-leadership-isnt-just-what-you-say-its-what-people-do-it" target="_blank" rel="noopener noreferrer">Edelman–LinkedIn, 2026. Survey of 1,100+ executives. ↗</a></div>
            </aside>
          </div>
        </section>
      </div>

      <section id="formats" className={`${styles.paperBand} ${styles.section}`}>
        <div className={styles.wrap}>
          <p className="studio-eyebrow">TRAINING FORMATS</p>
          <h2 className={styles.heading}>Designed around the<br /><em>leaders in the room.</em></h2>
          <div className={css.formats}>
            <div>
              <h3>Private executive or leadership team</h3>
              <p>For a CEO, founder, C-suite executive or small leadership team who wants a more visible public presence without creating an additional full-time responsibility. We tailor the positioning, audit and AI workflow to each leader and their communications support.</p>
              <div><a href="?inquiry=executive#proposal">One executive ↗</a><a href="?inquiry=team#proposal">Leadership team ↗</a></div>
            </div>
            <div>
              <h3>Agency client workshop</h3>
              <p>For PR and communications agencies looking to strengthen executive thought leadership as part of an existing client engagement. We align with your communications strategy, tailor the workshop to the client’s needs and work within your established review process.</p>
              <div><a href="?inquiry=agency#proposal">Plan for an agency client ↗</a></div>
            </div>
            <div>
              <h3>VC portfolio workshop</h3>
              <p>For platform teams helping founders build visibility, authority and a repeatable content practice. Participants develop their own positioning and an AI-supported workflow around real customer insights and business priorities.</p>
              <div><a href="?inquiry=vc#proposal">Plan for a portfolio ↗</a></div>
            </div>
          </div>
          <p className={css.assurance}><strong>Your agency remains the relationship owner.</strong> We agree on client communication, delivery scope and any follow-on work together before the engagement.</p>
        </div>
      </section>

      <section id="agenda" className={`${styles.wrap} ${styles.section}`}>
        <p className="studio-eyebrow">THE WORKING SESSION / 4 HOURS</p><h2 className={styles.heading}>Come with expertise.<br /><em>Leave with the work.</em></h2><p className={styles.lead}>A sample half-day agenda, tailored to your group’s goals and experience. Individual audits are prepared from profiles and intake responses supplied before the workshop.</p>
        <div className={styles.agenda}>{agenda.map(([time, heading, copy, asset]) => <div className={styles.agendaRow} key={time}><time>{time}</time><div><h3>{heading}</h3><p>{copy}</p></div><div className={styles.agendaAsset}><small>TAKE THIS WITH YOU</small>{asset}</div></div>)}</div>
      </section>

      <section className={`${styles.wrap} ${css.workflow}`} id="workflow">
        <p className="studio-eyebrow">SEE THE SYSTEM IN ACTION</p>
        <h2 className={styles.heading}>From executive insight<br /><em>to publish-ready drafts.</em></h2>
        <p className={styles.lead}>One useful idea can become multiple pieces of content without requiring the executive to manage every production step. I’ll demonstrate the AI content team I use in my own business, then guide participants through adapting a workflow to their approved tools and review process.</p>
        <div className={css.process}>
          <ol>{workflow.map(([name, copy], index) =>
            <li key={name}><span aria-hidden="true">0{index + 1}</span><div><h3>{name}</h3><p>{copy}</p></div></li>
          )}</ol>
          <figure className={styles.workshopPhoto}>
            <WindowBar title="inside-my-editing-team" detail="Review" />
            <Image src="/images/naya-workflow-review.jpg" alt="Naya reviewing three video mockups and asking her AI editor to change two overlays before approval" width={1280} height={720} unoptimized />
            <figcaption>My AI editor suggests the overlays. I decide what stays.<br /><Link className={styles.textLink} href="/ai-video-editor-workshop">Watch my 51-second walkthrough ↗</Link></figcaption>
          </figure>
        </div>
      </section>

      <section id="audit" className={`${styles.paperBand} ${styles.section}`}><div className={styles.wrap}>
        <p className="studio-eyebrow">OPEN A SAMPLE FILE</p><h2 className={styles.heading}>What’s hiding<br /><em>in plain sight?</em></h2><p className={styles.lead}>The audit connects public presence to business intent. Here is an illustrative example for a fictional B2B founder, showing the kind of specific feedback each participant receives.</p>
        <StudioWindow title="social-audit / example" detail="Illustrative, not a client result" className={styles.audit}>
          <div className={styles.auditBody}><div className={styles.auditTop}><strong>Founder, B2B operations software</strong><span>Goal: become useful to operations leaders</span></div>
            <div className={styles.auditCols}><div><h3>WHAT A BUYER SEES NOW</h3><blockquote>“Founder & CEO. Passionate about innovation and transforming the future of work.”</blockquote><p>Recent posts announce launches and team milestones. The profile names the role, but never explains the problem this founder understands better than most.</p></div><div className={styles.auditAfter}><h3>A MORE DISTINCT POINT OF VIEW</h3><blockquote>“Your team’s reporting problem may actually be a decision problem. Here are three signs I look for before adding another dashboard.”</blockquote><p>Use one real, approved example. Explain the tradeoff, show the lesson, and give the reader a way to apply it.</p></div></div>
            <div className={styles.auditPriorities}><div><h4>01 / Make the profile useful</h4><p>Name the buyer, the costly problem, and the experience behind the advice. Add a relevant proof point.</p></div><div><h4>02 / Show the judgment</h4><p>Build three themes from customer questions and hard decisions. Replace broad claims with specific observations.</p></div><div><h4>03 / Give it a rhythm</h4><p>Capture ideas weekly, draft with AI, and keep a human review owner. Measure relevant conversations as well as reach.</p></div></div>
          </div>
        </StudioWindow>
      </div></section>

      <section id="deliverables" className={`${styles.wrap} ${styles.section}`}><p className="studio-eyebrow">THE PARTICIPANT’S FOLDER</p><h2 className={styles.heading}>Useful on Monday.<br /><em>And the Monday after.</em></h2><ul className={styles.deliverables}>{deliverables.map(([heading, copy], index) => <li key={heading}><span>0{index + 1}</span><div><h3>{heading}</h3><p>{copy}</p></div></li>)}</ul>
        <p className={styles.lead}>The goal is for leaders to explain what they want to be known for, turn their experience into useful content, and run a review process that preserves their voice. Their team leaves knowing what to publish next and who owns each step.</p>
      </section>

      <CommunityStories placement="workshops" />

      <section id="proposal" className={`${styles.wrap} ${css.proposal}`}>
        <div>
          <p className="studio-eyebrow">PLAN YOUR SESSION</p>
          <h2 className={styles.heading}>Request a<br /><em>workshop proposal.</em></h2>
          <p className={styles.lead}>Start with your contact details and who the workshop is for. I’ll use your goals, group size and timing to tailor the proposal.</p>
          <p className="mt-5 leading-7">Working through an agency? Include the referring partner so we can coordinate the next steps together.</p>
          <BriefDownload />
        </div>
        <WorkshopProposal />
      </section>

      <section className={`${styles.paperBand} ${styles.section}`} id="facilitator">
        <div className={`${styles.wrap} ${css.founder}`}>
          <div>
            <p className="studio-eyebrow">YOUR FACILITATOR / NAYA BERE</p>
            <h2 className={styles.heading}>I build it. I use it.<br /><em>I teach it.</em></h2>
            <p className={styles.lead}>I’m the founder of The Black Female Engineer. I create campaigns for technology brands and reach a community of 350K+ across platforms.</p>
            <h3>How I turn a folder of footage into a Reel</h3>
            <p>When I have a story in mind, the footage I need can be scattered across dozens of clips. Finding the right shot for each line of a voiceover takes time.</p>
            <p>So I built an AI editing team. I give it the story, footage and a style reference. One assistant finds shots, another assembles a first cut. I review the timing and text on screen, ask for changes and decide what goes out.</p>
            <p>I teach this process in my AI education community. In a workshop, we adapt it to your team’s tools, voice and approval process.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5">
              <Link href="/ai-video-editor-workshop" className={styles.textLink}>See how the edit came together ↗</Link>
              <Link href="/brand-partnerships#speaking" className={styles.textLink}>Speaking & brand work ↗</Link>
            </div>
          </div>
          <figure className={styles.workshopPhoto}>
            <WindowBar title="a-finished-reel.mp4" detail="My work" />
            <video controls playsInline preload="none" poster="/videos/ai-video-editor-reel-poster.jpg" aria-label="Watch Naya’s finished Reel, edited with her AI team">
              <source src="/videos/ai-video-editor-reel.mp4" type="video/mp4" />
            </video>
            <figcaption>Watch the finished Reel.</figcaption>
          </figure>
        </div>
      </section>

      <section id="planning" className={`${styles.wrap} ${styles.section}`}><p className="studio-eyebrow">FOR THE PERSON MAKING IT HAPPEN</p><h2 className={styles.heading}>The practical<br /><em>details.</em></h2><div className={styles.faq}>
        <details open><summary>What is the ideal cohort size?</summary><p>Private sessions can be scoped for an individual executive or a small leadership team. For group workshops, 15–30 participants is the recommended cohort size. We agree on the format, preparation and level of personalization before booking.</p></details>
        <details><summary>What happens before the session?</summary><p>We align with you, your agency or your platform lead on the audience, business goals, approved tools, and review requirements. Participants share their profile links, goals, and relevant content in advance so their individual audits are ready for the workshop.</p></details>
        <details><summary>What do participants need?</summary><p>A laptop, access to an organization-approved AI tool, and a few examples of their own public or approved work. Use only approved or non-sensitive source material throughout. Your organization’s information-sharing and communications policies guide the exercises.</p></details>
        <details><summary>How do you work with our existing agency or communications team?</summary><p>We begin by agreeing on the client’s objectives, approved tools, brand guidelines, review permissions and delivery scope. Your agency remains the relationship owner, and your communications team can participate in the process. Any follow-on engagement or direct client communication is agreed with the agency in advance.</p></details>
        <details><summary>How do we measure whether it was useful?</summary><p>Start with completed assets: the audit priorities, positioning statement, drafts, and 30-day plan. Then review publishing follow-through, time from idea to approved draft, and relevant audience responses. Agree on your baseline and measures in the brief.</p></details>
        <details><summary>Does a fully autonomous AI team get built in the workshop?</summary><p>The workshop establishes positioning and a practical AI-supported content workflow. For three months of private implementation and handover, explore <Link className={styles.textLink} href="/executive-advisory">Executive AI Content Advisory</Link>. Follow-on support is optional and coordinated with the referring agency or VC team.</p></details>
        <details><summary>How do we arrange delivery and a proposal?</summary><p>Tell me who the workshop is for. If you know your timing, group size or tool requirements, include those too. We’ll agree on the scope, preparation and delivery before booking.</p></details>
      </div><WorkshopActions />
        <p className="mt-5">Need one-to-one implementation after the workshop? <Link className={styles.textLink} href="/executive-advisory">Explore private executive advisory ↗</Link></p>
      </section>

      <div id="forward" className={styles.wrap}>
        <StudioWindow title="forward-this-brief.txt" detail="Ready to share">
          <div className={styles.forward}>
            <div><h2>Know who needs this?</h2><p>Send the one-page brief for approval or share the full agenda, sample audit and participant deliverables with your team.</p></div>
            <div><BriefDownload /><ShareBrief /></div>
          </div>
        </StudioWindow>
      </div>
      <section className={`${styles.wrap} ${styles.closing}`}>
        <p className="studio-eyebrow">LET’S MAKE THEIR EXPERTISE VISIBLE</p>
        <h2 className={styles.heading}>Bring the right<br /><em>people into the room.</em></h2>
        <p>Tell me who you’re bringing together and what you want them to be able to do. We’ll shape the session around that.</p>
        <WorkshopActions />
      </section>
    </main>
  </>;
}
