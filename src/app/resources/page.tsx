import { StudioHero, WindowBar } from "@/components/studio/StudioChrome";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";

export const metadata = {
  title: "Resources | The Black Female Engineer",
  description: "The content workflows, AI experiments, and practical guides behind Naya’s work.",
  openGraph: {
    title: "Resources | The Black Female Engineer",
    description: "The content workflows, AI experiments, and practical guides behind Naya’s work.",
    url: "/resources",
    type: "website",
    images: [{ url: "/images/bfeimage2.png", alt: "The Black Female Engineer" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Resources | The Black Female Engineer",
    description: "The content workflows, AI experiments, and practical guides behind Naya’s work.",
    images: ["/images/bfeimage2.png"],
  },
};

export default function ResourcesPage() {
  const resourceCategories = [
    {
      title: "Behind the content",
      description: "A closer look at the thinking and systems I use in my own business.",
      items: [
        { name: "The Content Engineering Blueprint", description: "The workflows, prompts, and systems behind my content", tag: "Free guide", href: "/resources/content-engineering-blueprint" },
        { name: "Inside my AI editing team", description: "From footage and a style reference to a first cut I can review", tag: "Project", href: "/ai-video-editor-workshop" },
        { name: "A GPT of your future self", description: "An experiment in making a new perspective part of your everyday thinking", tag: "Read", href: "/blog/create-a-gpt-of-your-future-self" },
      ],
    },
    {
      title: "Make room for the work",
      description: "A few practical starting points for working with more intention.",
      items: [
        { name: "The 3-Hour Workday", description: "A five-phase approach to using AI to reclaim time", tag: "Free guide", href: "/resources/3-hour-workday" },
        { name: "Non-Negotiable Systems Planner", description: "A printable weekly planner for the habits and systems that matter to you", tag: "Free planner", href: "/resources/non-negotiable-systems-planner" },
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
              Want to put this into practice?
            </h2>
            <p className="text-white/60 mb-8">
              Develop your content and your voice, with an AI system to help you scale the work.
            </p>
            <Link
              href="/work-with-naya"
              className="inline-block bg-[var(--cta-bg)] text-white px-8 py-4 rounded-full font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              Explore working together
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
