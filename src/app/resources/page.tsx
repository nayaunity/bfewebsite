import { StudioHero, WindowBar } from "@/components/studio/StudioChrome";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";

export const metadata = {
  title: "Resources | The Black Female Engineer",
  description: "Free resources on AI, career growth, and building income for people ready to level up.",
  openGraph: {
    title: "Resources | The Black Female Engineer",
    description: "Free resources on AI, career growth, and building income for people ready to level up.",
    url: "/resources",
    type: "website",
    images: [{ url: "/images/bfeimage2.png", alt: "The Black Female Engineer" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Resources | The Black Female Engineer",
    description: "Free resources on AI, career growth, and building income for people ready to level up.",
    images: ["/images/bfeimage2.png"],
  },
};

export default function ResourcesPage() {
  const resourceCategories = [
    {
      title: "AI & Skills",
      description: "Learn to use AI to build, earn, and grow.",
      items: [
        { name: "The Content Engineering Blueprint", description: "The AI workflows, prompts, and systems behind my content", tag: "New", href: "/resources/content-engineering-blueprint" },
        { name: "The $60K/Month Blueprint", description: "The business model, systems, and AI leverage behind building a $60K/month business", tag: "New", href: "/blog/60-k-business-breakdown" },
        { name: "The 3-Hour Workday Ebook", description: "A step-by-step guide to using AI to reclaim your time with a 5-phase system", tag: "Featured", href: "/resources/3-hour-workday" },
        { name: "Claude Code 101", description: "Your beginner's guide to building with AI in the terminal", tag: "Beginner", href: "/resources/claude-code-101" },
        { name: "Claude Architect Mock Exam", description: "48-question practice exam for Claude Certified Architect certification", tag: "Featured", href: "/resources/claude-architect-exam" },
        { name: "AI Money Stack Quiz", description: "Find which AI tools + business model fits your skills and goals", tag: "Featured", href: "/resources/ai-money-quiz" },
        { name: "Founder of Your Life Quiz", description: "Find where you're leaking time and what your first 'hire' should be", tag: "New", href: "/resources/build-your-team" },
      ],
    },
    {
      title: "Career & Income",
      description: "Actionable advice for earning more and growing your career.",
      items: [
        { name: "Resume & LinkedIn", description: "Stand out to recruiters and hiring managers", tag: "Essential", href: "/resources/resume-linkedin" },
        { name: "Personal Branding", description: "Build your reputation and attract opportunities", tag: "Growth", href: "/resources/personal-branding" },
        { name: "Salary Negotiation Guide", description: "Get paid what you're worth", tag: "Essential", href: "/resources/salary-negotiation" },
        { name: "Gaining Experience Without Experience", description: "Build your portfolio through projects, open source, and more", tag: "Beginner", href: "/resources/gaining-experience" },
        { name: "Non-Negotiable Systems Planner", description: "A printable weekly planner for locking in the systems that drive your money, career, and lifestyle", tag: "New", href: "/resources/non-negotiable-systems-planner" },
      ],
    },
  ];

  return (
    <>
      <PagePresenceTracker page="resources" />
      <Navigation />
      <main className="pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]">
        {/* Hero */}
        <StudioHero file="the-resource-folder" eyebrow="TAKE WHAT YOU NEED. MAKE SOMETHING OF IT." title={<>Good ideas.<br /><em>Open access.</em></>} description="The guides, tools, and working systems behind the content. Open a folder, find your starting point, and put something into practice." />

        {/* Resource Categories */}
        {resourceCategories.map((category, categoryIndex) => (
          <section
            key={categoryIndex}
            className={categoryIndex % 2 === 0 ? "bg-[var(--gray-50)] py-16 md:py-24" : "bg-[var(--background)] py-16 md:py-24"}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="font-serif text-3xl md:text-4xl">{category.title}</h2>
                <p className="mt-2 text-[var(--gray-600)]">{category.description}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <Link
                    key={itemIndex}
                    href={item.href || "#"}
                    className="studio-resource-card bg-[var(--card-bg)] p-6 rounded-2xl border border-[var(--card-border)] hover:border-[var(--accent)] hover:shadow-lg transition-all group"
                  >
                    <WindowBar title={item.tag === "New" ? "New in the folder" : "From the resource folder"} detail={item.tag} />
                    <div className="studio-resource-card-content">
                      <h3>{item.name}</h3>
                      <p className="text-sm text-[var(--gray-600)]">{item.description}</p>
                      <span>Open resource ↗</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="bg-[var(--dark-section-bg)] py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
              Have something to share?
            </h2>
            <p className="text-white/60 mb-8">
              Help inspire the next generation of innovators with your knowledge.
            </p>
            <Link
              href="/resources/submit"
              className="inline-block bg-[var(--cta-bg)] text-white px-8 py-4 rounded-full font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              Submit a Resource
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
