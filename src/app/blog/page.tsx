import { StudioHero } from "@/components/studio/StudioChrome";
import NewsletterButton from "@/components/studio/NewsletterButton";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PagePresenceTracker } from "@/components/PagePresenceTracker";
import { getAllPostsMeta, getFeaturedPosts, getAllCategories, getPostsCount } from "@/lib/blog";

export const revalidate = 300; // Revalidate every 5 minutes

const POSTS_PER_PAGE = 12;

export const metadata = {
  title: "Blog | The Black Female Engineer",
  description: "Articles on AI, career growth, and building income on your own terms.",
  openGraph: {
    title: "Blog | The Black Female Engineer",
    description: "Articles on AI, career growth, and building income on your own terms.",
    url: "/blog",
    type: "website",
    images: [{ url: "/images/bfeimage2.png", alt: "The Black Female Engineer" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Blog | The Black Female Engineer",
    description: "Articles on AI, career growth, and building income on your own terms.",
    images: ["/images/bfeimage2.png"],
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const { page: pageParam, category: categoryParam } = await searchParams;
  const selectedCategory = categoryParam || "All";
  const categoryQuery = selectedCategory === "All" ? "" : `&category=${encodeURIComponent(selectedCategory)}`;
  const currentPage = Math.max(1, parseInt(pageParam || "1", 10) || 1);

  const [recentPosts, featuredPosts, blogCategories, totalPosts] = await Promise.all([
    getAllPostsMeta({ limit: POSTS_PER_PAGE, offset: (currentPage - 1) * POSTS_PER_PAGE, category: selectedCategory }),
    getFeaturedPosts(),
    getAllCategories(),
    getPostsCount(selectedCategory),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalPosts / POSTS_PER_PAGE));

  return (
    <>
      <PagePresenceTracker page="blog" />
      <Navigation />
      <main className="pt-32 md:pt-40 bg-[var(--background)] text-[var(--foreground)]">
        {/* Hero */}
        <StudioHero file="notes-from-the-studio" eyebrow="THINKING OUT LOUD. BUILDING IN PUBLIC." title={<>From my tabs<br />to <em>yours.</em></>} description="Notes on AI, content, career growth, and the systems behind the work. The ideas I’m testing, the things I’m learning, and what you can take with you." />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            {/* Category filters */}
            <div className="mt-8 flex flex-wrap gap-3">
              {blogCategories.map((category) => (
                <Link
                  href={category === "All" ? "/blog" : `/blog?category=${encodeURIComponent(category)}`}
                  aria-current={category === selectedCategory ? "page" : undefined}
                  key={category}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === selectedCategory
                      ? "bg-[var(--cta-bg)] text-white"
                      : "bg-[var(--gray-100)] text-[var(--gray-600)] hover:bg-[var(--gray-200)]"
                  }`}
                >
                  {category}
                </Link>
              ))}
            </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && currentPage === 1 && selectedCategory === "All" && (
          <section className="bg-[var(--gray-50)] py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-serif text-2xl md:text-3xl mb-8">Featured</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {featuredPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group bg-[var(--card-bg)] rounded-2xl overflow-hidden border border-[var(--card-border)] hover:border-[var(--accent)] hover:shadow-lg transition-all"
                  >
                    {post.image && (
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs px-2 py-1 rounded-full bg-[var(--cta-bg)] text-white font-medium">
                          {post.category}
                        </span>
                        <span className="text-sm text-[var(--gray-600)]">{post.readTime}</span>
                      </div>
                      <h3 className="font-serif text-xl md:text-2xl group-hover:text-[var(--accent)] transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-[var(--gray-600)] line-clamp-2">{post.excerpt}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm text-[var(--gray-600)]">
                          {new Date(post.publishedAt).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        <svg
                          className="w-5 h-5 text-[var(--gray-200)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Posts */}
        <section className="bg-[var(--background)] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl mb-8">
              {featuredPosts.length > 0 ? "All Articles" : "Articles"}
            </h2>

            {recentPosts.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--gray-100)] flex items-center justify-center">
                  <svg className="w-8 h-8 text-[var(--gray-400)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                  </svg>
                </div>
                <h3 className="font-serif text-xl mb-2">No articles yet</h3>
                <p className="text-[var(--gray-600)]">Check back soon for new content!</p>
              </div>
            ) : (
              <div className="divide-y divide-[var(--card-border)]">
                {recentPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col-reverse md:flex-row gap-6 py-8 first:pt-0 last:pb-0"
                  >
                    <div className="flex-1">
                      <h3 className="font-serif text-xl md:text-2xl font-medium group-hover:text-[var(--accent)] transition-colors leading-tight">
                        {post.title}
                      </h3>
                      <p className="mt-3 text-[var(--gray-600)] line-clamp-2">{post.excerpt}</p>
                      <div className="mt-4 flex items-center gap-2 text-sm text-[var(--gray-500)]">
                        <span className="uppercase">
                          {new Date(post.publishedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <span>·</span>
                        <span>{post.author}</span>
                      </div>
                    </div>
                    {post.image && (
                      <div className="relative w-full md:w-80 aspect-[16/9] flex-shrink-0 rounded-xl overflow-hidden bg-[var(--gray-100)]">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-4">
                <Link
                  href={currentPage > 1 ? `/blog?page=${currentPage - 1}${categoryQuery}` : "#"}
                  aria-disabled={currentPage <= 1}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    currentPage <= 1
                      ? "bg-[var(--gray-100)] text-[var(--gray-400)] pointer-events-none"
                      : "bg-[var(--gray-100)] text-[var(--foreground)] hover:bg-[var(--gray-200)]"
                  }`}
                >
                  Previous
                </Link>
                <span className="text-sm text-[var(--gray-600)]">
                  Page {currentPage} of {totalPages}
                </span>
                <Link
                  href={currentPage < totalPages ? `/blog?page=${currentPage + 1}${categoryQuery}` : "#"}
                  aria-disabled={currentPage >= totalPages}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    currentPage >= totalPages
                      ? "bg-[var(--gray-100)] text-[var(--gray-400)] pointer-events-none"
                      : "bg-[var(--cta-bg)] text-white hover:bg-[var(--accent-hover)]"
                  }`}
                >
                  Next
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="bg-[var(--dark-section-bg)] py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
              Never miss an article
            </h2>
            <p className="text-white/60 mb-8">
              Get the latest posts on AI, career growth, and income delivered to your inbox.
            </p>
            <NewsletterButton />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
