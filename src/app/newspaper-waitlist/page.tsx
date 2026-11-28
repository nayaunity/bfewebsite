import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import PageViewTracker from "./PageViewTracker";
import WaitlistForm from "./WaitlistForm";

const TITLE = "Your Own Personal Newspaper | The Black Female Engineer";
const DESCRIPTION =
  "A daily newspaper with one reader: you. Your calendar, your priorities, your weather, printed on paper before you pick up your phone. Join the waitlist for the ready-made version.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/newspaper-waitlist",
    type: "website",
    images: [
      { url: "/images/bfeimage2.png", alt: "The Black Female Engineer" },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/bfeimage2.png"],
  },
};

const sections = [
  {
    number: "01",
    label: "THE MASTHEAD",
    title: "Your name on the front page",
    description:
      "Your own title, your own issue number, and today's date. One edition, one reader, printed fresh every morning.",
  },
  {
    number: "02",
    label: "THE WEATHER",
    title: "What it actually feels like outside",
    description:
      "Today's temperature, the high, and the low for where you live, so you can get dressed without unlocking anything.",
  },
  {
    number: "03",
    label: "THE DAY'S ENGAGEMENTS",
    title: "Your calendar, already read for you",
    description:
      "Every meeting and commitment in order, pulled from the calendar you already keep.",
  },
  {
    number: "04",
    label: "ORDERS OF BUSINESS",
    title: "The short list that matters",
    description:
      "Your priorities as real checkboxes you can mark with a pen, not another list that pings you.",
  },
  {
    number: "05",
    label: "THE BRIEFING",
    title: "What happened while you slept",
    description:
      "The emails, meeting notes, and updates worth knowing about before your first cup of coffee, summarized instead of dumped on you.",
  },
  {
    number: "06",
    label: "THE EDITOR'S NOTE",
    title: "One line to carry into the day",
    description:
      "A quote, a reminder, or a goal you set for yourself, printed where you will actually read it.",
  },
];

const steps = [
  {
    title: "Tell us what belongs on your front page",
    description:
      "Pick the sections you want and connect only the sources you choose, like your calendar, your weather, or your task list.",
  },
  {
    title: "Your newsroom runs overnight",
    description:
      "While you sleep, AI reads what came in, decides what matters, and lays out tomorrow's edition.",
  },
  {
    title: "It prints before you wake up",
    description:
      "You walk into the kitchen and your paper is already there, cut and waiting next to the coffee.",
  },
];

export default function NewspaperWaitlistPage() {
  return (
    <>
      <PagePresenceTracker page="newspaper-waitlist" />
      <PageViewTracker />
      <Navigation />

      <main className="pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]">
        {/* Hero */}
        <section className="pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
              <div>
                <span className="inline-block text-xs px-3 py-1 rounded-full font-medium bg-[var(--cta-bg)] text-white mb-4">
                  Coming soon
                </span>

                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
                  A newspaper with{" "}
                  <span className="italic text-[var(--accent)]">
                    one reader
                  </span>
                  . You.
                </h1>

                <p className="mt-6 text-lg text-[var(--gray-600)] leading-relaxed">
                  Imagine waking up, making your coffee, and picking up a
                  newspaper written exclusively for you. Your schedule. Your
                  priorities. What you need to know before the day starts. No
                  notifications, no feeds, and no 45 minutes lost to Instagram
                  before you get out of bed.
                </p>

                <p className="mt-4 text-lg text-[var(--gray-600)] leading-relaxed">
                  I built the first one for myself on a tiny computer and a
                  receipt printer. Now I am building the version that does not
                  ask you to touch any hardware or write any code.
                </p>

                <div className="mt-8 max-w-md">
                  <WaitlistForm location="hero" />
                </div>
              </div>

              {/* Newspaper preview */}
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-8 md:p-10 shadow-sm">
                <p className="font-serif text-3xl md:text-4xl text-center text-[var(--foreground)]">
                  The Morning Slip
                </p>
                <p className="font-serif italic text-center text-[var(--gray-600)] mt-1">
                  A private edition for one reader
                </p>

                <div className="border-t-2 border-[var(--foreground)] mt-4" />
                <div className="border-t border-[var(--foreground)] mt-1" />

                <p className="text-center text-xs tracking-[0.2em] text-[var(--gray-600)] mt-3">
                  NO. 001 | PRIVATE EDITION
                </p>

                <div className="border-t border-[var(--card-border)] mt-3 pt-5">
                  <p className="text-xs tracking-[0.2em] text-[var(--gray-600)]">
                    THE WEATHER
                  </p>
                  <div className="flex items-baseline gap-4 mt-2">
                    <span className="font-serif text-5xl">48&deg;</span>
                    <div>
                      <p className="font-semibold">
                        A beautiful morning awaits.
                      </p>
                      <p className="text-[var(--gray-600)] text-sm">
                        High 52&deg; | Low 38&deg;
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[var(--card-border)] mt-5 pt-5">
                  <p className="text-xs tracking-[0.2em] text-[var(--gray-600)]">
                    THE DAY&apos;S ENGAGEMENTS
                  </p>
                  <ul className="mt-2 space-y-1">
                    {[
                      ["9:00 AM", "Review today's calendar"],
                      ["11:00 AM", "Work on my biggest priority"],
                      ["1:00 PM", "Lunch and a walk"],
                    ].map(([time, event]) => (
                      <li key={time} className="flex gap-4">
                        <span className="text-xs text-[var(--gray-600)] w-20 flex-shrink-0 pt-1">
                          {time}
                        </span>
                        <span className="font-serif">{event}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--card-border)] mt-5 pt-5">
                  <p className="text-xs tracking-[0.2em] text-[var(--gray-600)]">
                    ORDERS OF BUSINESS
                  </p>
                  <ul className="mt-2 space-y-2">
                    {[
                      "Respond to important emails",
                      "Make progress on my biggest goal",
                      "Spend time away from my phone",
                    ].map((task) => (
                      <li key={task} className="flex items-center gap-3">
                        <span className="w-4 h-4 border-2 border-[var(--foreground)] flex-shrink-0" />
                        <span className="font-serif">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--card-border)] mt-5 pt-5 text-center">
                  <p className="font-serif italic">
                    &ldquo;Make room for what matters.&rdquo;
                  </p>
                  <p className="text-xs tracking-[0.2em] text-[var(--gray-600)] mt-2">
                    THE EDITOR&apos;S NOTE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="bg-[var(--dark-section-bg)] py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-white">
              We have the most intelligent technology in history. We are still
              scrolling.
            </h2>
            <p className="mt-6 text-white/60 text-lg leading-relaxed">
              I am obsessed with using AI to live more in the physical world. A
              printed page cannot send you a notification, autoplay a video, or
              keep you in bed for an extra hour. It just tells you what your day
              holds and then gets out of your way.
            </p>
          </div>
        </section>

        {/* What is inside */}
        <section className="bg-[var(--gray-50)] py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl">
                <span className="italic">what&apos;s</span> IN YOUR EDITION
              </h2>
              <p className="mt-4 text-[var(--gray-600)] max-w-lg mx-auto">
                Six sections, all of them yours. Keep the ones you want, rename
                them, or add your own.
              </p>
            </div>

            <div className="space-y-6">
              {sections.map((section) => (
                <div
                  key={section.number}
                  className="bg-[var(--card-bg)] rounded-2xl border border-[var(--card-border)] p-6 md:p-8 flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <span className="font-serif text-3xl md:text-4xl text-[var(--accent)]">
                      {section.number}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs tracking-widest text-[var(--gray-600)] mb-1">
                      {section.label}
                    </p>
                    <h3 className="font-serif text-xl md:text-2xl">
                      {section.title}
                    </h3>
                    <p className="mt-2 text-[var(--gray-600)] text-sm leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-[var(--background)] py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="font-serif text-3xl md:text-4xl">
                How it <span className="italic text-[var(--accent)]">works</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6"
                >
                  <span className="font-serif text-3xl text-[var(--accent)]">
                    {i + 1}
                  </span>
                  <h3 className="font-serif text-xl mt-2">{step.title}</h3>
                  <p className="mt-2 text-[var(--gray-600)] text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Build it yourself */}
        <section className="bg-[var(--surface-warm)] py-16 md:py-24 border-y border-[var(--border-warm)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl">
              Do not want to wait?
            </h2>
            <p className="mt-4 text-[var(--gray-600)] text-lg leading-relaxed">
              The full build is already written up and free. Two products, one
              prompt that turns AI into your hardware tutor, and the complete
              Python template that lays out the page and cuts the paper. No
              soldering, and no coding experience needed.
            </p>
            <Link
              href="/blog/build-your-own-ai-newspaper"
              className="inline-block mt-8 px-8 py-4 rounded-xl bg-[var(--cta-bg)] text-white font-medium hover:opacity-90 transition-opacity"
            >
              Read the free build guide
            </Link>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[var(--background)] py-16 md:py-24">
          <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl">
              Be first to hold{" "}
              <span className="italic text-[var(--accent)]">your edition</span>
            </h2>
            <p className="mt-4 text-[var(--gray-600)] leading-relaxed">
              I am building this in public. Join the waitlist and I will tell
              you the moment the first editions go out.
            </p>
            <div className="mt-8 text-left">
              <WaitlistForm location="footer" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
