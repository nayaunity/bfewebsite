import Link from "next/link";
import Image from "next/image";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { StudioHero, StudioWindow, WindowBar } from "@/components/studio/StudioChrome";
import ShareBrief from "@/components/studio/ShareBrief";
import styles from "@/components/studio/offer-pages.module.css";
import PageViewTracker from "./PageViewTracker";

const title = "Executive Content Workshops for Agencies & VC Firms | Naya Bere";
const description = "A half-day workshop for 15–30 executives or portfolio founders. Individual social audits, sharper positioning, AI-supported content workflows, and a practical 30-day plan. Agenda and deliverables inside.";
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

export default function WorkshopsPage() {
  return <>
    <PagePresenceTracker page="workshops" /><PageViewTracker />
    <main className={`${styles.page} ${styles.workshopPage}`}>
      <StudioHero file="the-workshop-brief" eyebrow="FOR AGENCIES & VC PLATFORM TEAMS" title={<>Their expertise.<br /><em>Out in the world.</em></>} description="Your executives and founders have ideas that could shape how buyers see their business. Too often, those ideas stay inside meetings. This half-day workshop turns invisible expertise into a clear public point of view, with AI supporting the work of getting it out consistently."
        footer={<div className={styles.heroFooter}><Link className="studio-action" href="/?inquiry=agency#brief-form">Plan a workshop <span aria-hidden="true">↗</span></Link><a className={styles.textLink} href="#agenda">See the agenda ↓</a><p>One brief. Everything your decision-maker needs.</p></div>}>
        <figure className={styles.workshopPhoto}>
          <WindowBar title="inside-the-workshop" detail="In the room" />
          <Image src="/images/naya-workshop-participants.png" alt="Naya leading an AI workshop as participants raise their hands, with laptops open across the room" width={1179} height={655} unoptimized priority />
          <figcaption>Naya Bere leading a hands-on AI workshop.</figcaption>
        </figure>
      </StudioHero>

      <div className={styles.wrap}>
        <nav className={styles.jumpNav} aria-label="Workshop brief sections"><a href="#why">Why it matters</a><a href="#agenda">Agenda</a><a href="#audit">Sample audit</a><a href="#deliverables">Deliverables</a><a href="#planning">Planning details</a><a href="#forward">Forward this brief ↗</a></nav>
        <section id="why" className={styles.section}>
          <p className="studio-eyebrow">THE BUSINESS CASE</p>
          <h2 className={`${styles.heading} ${styles.workshopBusinessHeading}`}>A title tells people what you do.<br /><em>A distinct perspective shows them how you think.</em></h2>
          <div className={styles.split}>
            <div><p className={styles.lead}>That matters when customers are deciding whose judgment to trust, which company to consider, and what to share with their buying group.</p><p className="mt-6 leading-8">We work on the gap between what a leader knows and what the market can actually see. AI makes the process repeatable. The expertise stays theirs.</p></div>
            <aside className={styles.fact}><strong>52%</strong><p>of B2B decision-makers said thought leadership helped their buying group decide which vendor to choose.</p><div className={styles.source}><a href="https://www.edelman.com/insights/thought-leadership-isnt-just-what-you-say-its-what-people-do-it" target="_blank" rel="noopener noreferrer">Edelman–LinkedIn, 2026. Research with 1,100+ executives. ↗</a></div></aside>
          </div>
        </section>
      </div>

      <section className={`${styles.paperBand} ${styles.section}`}>
        <div className={styles.wrap}><p className="studio-eyebrow">TWO WAYS TO BRING THE RIGHT PEOPLE TOGETHER</p><div className={`${styles.split} mt-8`}>
          <div><h2 className="text-3xl mb-5">For agency client leaders.</h2><p className="leading-8">Give executives a shared starting point for stronger thought leadership. Connect positioning, voice, and content execution to the communications work your agency already leads.</p><p className="leading-8 mt-4">You remain the relationship owner. We agree on the brief, client communication, and any follow-on work together before the session.</p></div>
          <div><h2 className="text-3xl mb-5">For portfolio founders.</h2><p className="leading-8">Bring 15–30 founders into a practical working session. Each founder develops their own perspective and plan, while your platform team gives the portfolio a repeatable way to make its expertise visible.</p><p className="leading-8 mt-4">Best for founders with real customer insight and a business to build, who need a clearer way to communicate what they know.</p></div>
        </div></div>
      </section>

      <section id="agenda" className={`${styles.wrap} ${styles.section}`}>
        <p className="studio-eyebrow">THE WORKING SESSION / 4 HOURS</p><h2 className={styles.heading}>Come with expertise.<br /><em>Leave with the work.</em></h2><p className={styles.lead}>A sample half-day agenda, tailored to your cohort’s goals and experience. Individual audits are prepared from profiles and intake responses supplied before the workshop.</p>
        <div className={styles.agenda}>{agenda.map(([time, heading, copy, asset]) => <div className={styles.agendaRow} key={time}><time>{time}</time><div><h3>{heading}</h3><p>{copy}</p></div><div className={styles.agendaAsset}><small>TAKE THIS WITH YOU</small>{asset}</div></div>)}</div>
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
        <p className={styles.lead}>The intended outcome: leaders can explain what they want to be known for, turn their experience into useful content, and run a review process that preserves their voice. Their team leaves knowing what to publish next and who owns each step.</p>
      </section>

      <section className={`${styles.paperBand} ${styles.section}`}><div className={`${styles.wrap} ${styles.split}`}><div><p className="studio-eyebrow">YOUR FACILITATOR</p><h2 className={styles.heading}>I build it.<br />I use it.<br /><em>I teach it.</em></h2></div><div className="pt-7"><h3 className="text-3xl mb-5">Naya Bere</h3><p className="leading-8">Engineer, creator, founder of The Black Female Engineer, and the voice behind a 350K+ community. I build AI systems inside my own media business and create campaigns for leading technology brands.</p><p className="leading-8 mt-5">The session includes a demonstration of my existing AI content team, so the workflow has a concrete starting point. My speaking includes Microsoft at AfroTech and the Content to Company keynote.</p><div className="flex flex-wrap gap-6 mt-5"><Link href="/ai-video-editor-workshop" className={styles.textLink}>See the working AI team ↗</Link><Link href="/brand-partnerships#speaking" className={styles.textLink}>Speaking & brand work ↗</Link></div></div></div></section>

      <section id="planning" className={`${styles.wrap} ${styles.section}`}><p className="studio-eyebrow">FOR THE PERSON MAKING IT HAPPEN</p><h2 className={styles.heading}>The practical<br /><em>details.</em></h2><div className={styles.faq}>
        <details open><summary>What is the ideal cohort size?</summary><p>15–30 executives or founders. A focused cohort leaves room for exercises, discussion, and individual application. For a larger group or a small leadership team, we will adapt the format and scope before booking.</p></details>
        <details><summary>What happens before the session?</summary><p>We align with your agency or platform lead on the audience, business goals, approved tools, and review requirements. Participants share their profile links, goals, and relevant content in advance so their individual audits are ready for the workshop.</p></details>
        <details><summary>What do participants need?</summary><p>A laptop, access to an organization-approved AI tool, and a few examples of their own public or approved work. We can use non-confidential material throughout. Your organization’s information-sharing and communications policies guide the exercises.</p></details>
        <details><summary>Can our communications team take part?</summary><p>Yes. Including the people responsible for editing, review, and distribution helps the workflow carry into normal operations. AI supports drafting; leaders and their teams retain responsibility for accuracy, voice, and approval.</p></details>
        <details><summary>How do we measure whether it was useful?</summary><p>Start with completed assets: the audit priorities, positioning statement, drafts, and 30-day plan. Then review publishing follow-through, time from idea to approved draft, and relevant audience responses. Agree on your baseline and measures in the brief.</p></details>
        <details><summary>Does a fully autonomous AI team get built in the workshop?</summary><p>The workshop establishes positioning and a practical AI-supported content workflow. Leaders who need a team built around their business can explore the separate <Link className={styles.textLink} href="/content-coaching">90-day engagement</Link>. Follow-on support is optional and coordinated with the referring agency or VC team.</p></details>
        <details><summary>How do we arrange delivery and a proposal?</summary><p>Send the cohort size, your goals, preferred dates, location or virtual format, and any tool restrictions. I will use those details to scope the session, preparation, and delivery with you.</p></details>
      </div></section>

      <div id="forward" className={styles.wrap}><StudioWindow title="forward-this-brief.txt" detail="Ready to share"><div className={styles.forward}><div><h2>Know who needs this?</h2><p>Forward this page. The agenda, sample audit, participant deliverables, and planning details are all here, so you don’t have to make the case twice.</p></div><ShareBrief /></div></StudioWindow></div>
      <section className={`${styles.wrap} ${styles.closing}`}><p className="studio-eyebrow">LET’S MAKE THEIR EXPERTISE VISIBLE</p><h2 className={styles.heading}>Bring the right<br /><em>people into the room.</em></h2><p>Tell me who you are bringing together and what you want them to leave able to do. We’ll shape the session around that.</p><div className="flex flex-wrap gap-4"><Link className="studio-action" href="/?inquiry=agency#brief-form">Plan an agency workshop ↗</Link><Link className="studio-action" href="/?inquiry=vc#brief-form">Plan a portfolio workshop ↗</Link></div></section>
    </main>
  </>;
}
