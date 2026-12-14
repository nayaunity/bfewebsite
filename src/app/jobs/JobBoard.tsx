"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

interface Job {
  id: string;
  company: string;
  companySlug: string;
  title: string;
  location: string;
  type: string;
  remote: boolean;
  salary: string;
  posted: string;
  tags: string[];
  href: string;
  category: string;
}

interface Company {
  name: string;
  slug: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

const categories = [
  "All Jobs",
  "Software Engineering",
  "Data Science",
  "Product Management",
  "DevOps / SRE",
  "Design",
];

// Map external URLs to internal detail pages
const internalJobPages: Record<string, string> = {
  "opp/1389": "/jobs/nomura-risk-technology-analyst",
  "opp/1390": "/jobs/nomura-client-services-summer-analyst",
  "opp/1279": "/jobs/nomura-summer-analyst-program",
  "jobId=43140": "/jobs/ibm-software-engineer-apprentice",
  "connect-engineering-apprenticeship": "/jobs/airbnb-connect-apprenticeship",
  "anthropic/jobs/5023394008": "/jobs/anthropic-fellows-program",
  "anthropic/jobs/5189848008": "/jobs/anthropic-ai-stem-fellows",
};

const TARGET_COMPANIES = new Set([
  "Stripe", "Figma", "Databricks", "Twilio", "DoorDash", "Anthropic", "Glean",
  "Cloudflare", "ZipRecruiter", "ClickHouse", "Affirm", "GitLab", "Reddit",
  "Gusto", "Amplitude", "Airtable", "Grammarly", "Temporal", "LaunchDarkly",
  "Scale AI", "Together AI", "Contentful", "Fireblocks", "SingleStore",
  "Labelbox", "Alchemy", "Materialize", "Blockchain.com", "PlanetScale",
  "project44", "Mercari", "Grafana Labs", "Attentive", "Marqeta", "Doximity",
  "Culture Amp", "Apollo",
]);

const mobileFilters = [
  { label: "All", value: "" },
  { label: "Full Stack", value: "software engineer,software developer" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "Data", value: "data" },
  { label: "AI/ML", value: "machine learning" },
  { label: "Manager", value: "manager" },
  { label: "Designer", value: "design" },
];

export default function JobBoard() {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize state from URL params
  const [jobs, setJobs] = useState<Job[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All Jobs");
  const [selectedCompany, setSelectedCompany] = useState(searchParams.get("company") || "");
  const [remoteOnly, setRemoteOnly] = useState(searchParams.get("remote") === "true");
  const [selectedMobileFilter, setSelectedMobileFilter] = useState(searchParams.get("search") || "");
  const [isInternational, setIsInternational] = useState(searchParams.get("region") === "international");
  const [connectionCounts, setConnectionCounts] = useState<Record<string, number>>({});

  // Sync filters to URL
  const updateURL = useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "" || value === "All Jobs" || value === "false") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    const newURL = params.toString() ? `/jobs?${params.toString()}` : "/jobs";
    router.replace(newURL, { scroll: false });
  }, [searchParams, router]);

  // Fetch companies on mount
  useEffect(() => {
    async function fetchCompanies() {
      try {
        const response = await fetch("/api/jobs/companies");
        const data = await response.json();
        if (data.companies) {
          setCompanies(data.companies);
        }
      } catch (error) {
        console.error("Failed to fetch companies:", error);
      }
    }
    fetchCompanies();
  }, []);

  useEffect(() => {
    if (!session?.user) return;
    fetch("/api/referrals/connection-counts")
      .then((res) => res.json())
      .then((data) => {
        if (data.counts) setConnectionCounts(data.counts);
      })
      .catch(() => {});
  }, [session?.user]);

  const handleSubmitResume = () => {
    if (session) {
      router.push("/profile");
    } else {
      router.push("/auth/signin?callbackUrl=/profile");
    }
  };

  const fetchJobs = useCallback(
    async (page = 1, append = false) => {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      try {
        const params = new URLSearchParams();
        params.set("page", page.toString());
        params.set("limit", "20");

        if (selectedCategory !== "All Jobs") {
          params.set("category", selectedCategory);
        }
        if (selectedCompany) {
          params.set("company", selectedCompany);
        }
        if (remoteOnly) {
          params.set("remote", "true");
        }
        if (selectedMobileFilter) {
          params.set("search", selectedMobileFilter);
        }
        if (isInternational) {
          params.set("region", "international");
        }

        const response = await fetch(`/api/jobs?${params.toString()}`);
        const data = await response.json();

        // Handle API errors gracefully
        if (!response.ok || !data.jobs) {
          console.error("API error:", data);
          if (!append) {
            setJobs([]);
            setPagination(null);
          }
          return;
        }

        if (append) {
          setJobs((prev) => [...prev, ...data.jobs]);
        } else {
          setJobs(data.jobs);
        }
        setPagination(data.pagination);
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [selectedCategory, selectedCompany, remoteOnly, selectedMobileFilter, isInternational]
  );

  useEffect(() => {
    fetchJobs(1, false);
  }, [fetchJobs]);

  const handlePageChange = async (page: number) => {
    await fetchJobs(page, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    updateURL({ category });
  };

  const handleCompanyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const company = e.target.value;
    setSelectedCompany(company);
    updateURL({ company });
  };

  const handleRemoteToggle = () => {
    const newValue = !remoteOnly;
    setRemoteOnly(newValue);
    updateURL({ remote: newValue ? "true" : null });
  };

  const handleMobileFilterChange = (filter: string) => {
    setSelectedMobileFilter(filter);
    updateURL({ search: filter || null });
  };

  const handleInternationalToggle = (international: boolean) => {
    setIsInternational(international);
    updateURL({ region: international ? "international" : null });
  };

  const handleJobClick = (job: Job) => {
    // Fire and forget - log the click without blocking navigation
    fetch("/api/jobs/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobId: job.id,
        company: job.company,
        companySlug: job.companySlug,
        jobTitle: job.title,
        applyUrl: job.href,
      }),
    }).catch(() => {
      // Silently fail - don't block the user
    });

    // Check if this job has an internal detail page
    const internalPage = Object.entries(internalJobPages).find(([urlPattern]) =>
      job.href?.includes(urlPattern)
    )?.[1];

    if (internalPage) {
      router.push(internalPage);
      return;
    }

    // Navigate to the job link
    if (job.href) {
      // Internal links use router navigation, external links open in new tab
      if (job.href.startsWith("/")) {
        router.push(job.href);
      } else {
        window.open(job.href, "_blank", "noopener,noreferrer");
      }
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--background)] pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight">
              Find your <span className="italic text-[var(--accent)]">next</span>
              <br />
              opportunity
            </h1>
            <p className="mt-6 text-xl text-[var(--gray-600)]">
              Explore roles at companies committed to diversity and inclusion in
              tech.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {session?.user && (
                <a
                  href="/profile/referrals"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--cta-bg)] text-white font-medium rounded-full hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Get Referrals <span aria-hidden="true">&rarr;</span>
                </a>
              )}
              <a
                href="/auto-apply/landing"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--cta-bg)] text-white font-medium rounded-full hover:bg-[#e6cf00] transition-colors"
              >
                Auto-Apply to Jobs <span aria-hidden="true">&rarr;</span>
              </a>
              <button
                onClick={handleSubmitResume}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--card-border)] text-[var(--foreground)] font-medium rounded-full hover:bg-[var(--gray-50)] transition-colors"
              >
                Submit Your Resume
              </button>
            </div>
          </div>

          {/* Mobile filter pills */}
          <div className="md:hidden mt-8">
            <div className="flex flex-wrap gap-2">
              {mobileFilters.map((filter) => (
                <button
                  key={filter.label}
                  onClick={() => handleMobileFilterChange(filter.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedMobileFilter === filter.value
                      ? "bg-[var(--cta-bg)] text-white"
                      : "bg-[var(--card-bg)] text-[var(--gray-600)] border border-[var(--card-border)]"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
              <button
                onClick={handleRemoteToggle}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  remoteOnly
                    ? "bg-[var(--cta-bg)] text-white"
                    : "bg-[var(--card-bg)] text-[var(--gray-600)] border border-[var(--card-border)]"
                }`}
              >
                Remote
              </button>
              <button
                onClick={() => handleInternationalToggle(false)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  !isInternational
                    ? "bg-[var(--cta-bg)] text-white"
                    : "bg-[var(--card-bg)] text-[var(--gray-600)] border border-[var(--card-border)]"
                }`}
              >
                US
              </button>
              <button
                onClick={() => handleInternationalToggle(true)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isInternational
                    ? "bg-[var(--cta-bg)] text-white"
                    : "bg-[var(--card-bg)] text-[var(--gray-600)] border border-[var(--card-border)]"
                }`}
              >
                International
              </button>
            </div>
            {pagination && (
              <p className="mt-3 text-sm text-[var(--gray-600)]">
                {pagination.total} {isInternational ? "international" : "US"} job{pagination.total !== 1 ? "s" : ""} found
              </p>
            )}
          </div>

          {/* Filters - hidden on mobile */}
          <div className="hidden md:block mt-6 space-y-4">
            {/* Categories */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-[var(--cta-bg)] text-white"
                      : "bg-[var(--gray-100)] text-[var(--gray-600)] hover:bg-[var(--gray-200)]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Additional Filters */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Company Filter */}
              <select
                value={selectedCompany}
                onChange={handleCompanyChange}
                className="px-4 py-2 rounded-lg border border-[var(--gray-200)] bg-[var(--background)] text-[var(--foreground)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--cta-bg)] focus:border-transparent"
              >
                <option value="">All Companies</option>
                {companies.map((company) => (
                  <option key={company.slug} value={company.slug}>
                    {company.name}
                  </option>
                ))}
              </select>

              {/* Remote Toggle */}
              <button
                onClick={handleRemoteToggle}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  remoteOnly
                    ? "bg-[var(--cta-bg)] text-white"
                    : "bg-[var(--gray-100)] text-[var(--gray-600)] hover:bg-[var(--gray-200)]"
                }`}
              >
                Remote Only
              </button>

              {/* US Toggle */}
              <button
                onClick={() => handleInternationalToggle(false)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  !isInternational
                    ? "bg-[var(--cta-bg)] text-white"
                    : "bg-[var(--gray-100)] text-[var(--gray-600)] hover:bg-[var(--gray-200)]"
                }`}
              >
                US
              </button>

              {/* International Toggle */}
              <button
                onClick={() => handleInternationalToggle(true)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isInternational
                    ? "bg-[var(--cta-bg)] text-white"
                    : "bg-[var(--gray-100)] text-[var(--gray-600)] hover:bg-[var(--gray-200)]"
                }`}
              >
                International
              </button>

              {/* Job Count */}
              {pagination && (
                <span className="text-sm text-[var(--gray-600)]">
                  {pagination.total} {isInternational ? "international" : "US"} job{pagination.total !== 1 ? "s" : ""}{" "}
                  found
                </span>
              )}
            </div>
          </div>
        </div>
      </section>


      {/* Featured Opportunities */}
      <section className="bg-[var(--background)] pt-8 md:pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <button
            onClick={() => router.push("/jobs/anthropic-fellows-program")}
            className="block w-full text-left bg-[var(--cta-bg)]/10 p-6 md:p-8 rounded-2xl hover:shadow-lg transition-shadow group border-2 border-[var(--accent)] cursor-pointer"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[var(--accent)] font-medium">Anthropic</span>
                  <span className="text-xs px-3 py-1 bg-[var(--cta-bg)] text-white rounded-full font-semibold">
                    APPLY BY APR 26
                  </span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl group-hover:text-[var(--accent)] transition-colors">
                  Anthropic Fellows Program
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[var(--gray-600)]">
                  <span>SF, London, Ontario or Remote (US)</span>
                  <span className="w-1 h-1 bg-[var(--gray-200)] rounded-full"></span>
                  <span>4 months</span>
                  <span className="w-1 h-1 bg-[var(--gray-200)] rounded-full"></span>
                  <span>$3,850/week + compute</span>
                </div>
                <p className="mt-3 text-sm text-[var(--gray-600)]">
                  4-month funded AI safety research fellowship with mentorship from Anthropic researchers. Python + US/UK/CA work auth required.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-[var(--accent)]">Learn More &rarr;</span>
              </div>
            </div>
          </button>

          <button
            onClick={() => router.push("/jobs/anthropic-ai-stem-fellows")}
            className="block w-full text-left bg-[var(--cta-bg)]/10 p-6 md:p-8 rounded-2xl hover:shadow-lg transition-shadow group border-2 border-[var(--accent)] cursor-pointer"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[var(--accent)] font-medium">Anthropic</span>
                  <span className="text-xs px-3 py-1 bg-[var(--cta-bg)] text-white rounded-full font-semibold">
                    APPLY BY MAY 15
                  </span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl group-hover:text-[var(--accent)] transition-colors">
                  Anthropic AI STEM Fellowship
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[var(--gray-600)]">
                  <span>San Francisco (in-person)</span>
                  <span className="w-1 h-1 bg-[var(--gray-200)] rounded-full"></span>
                  <span>3 months</span>
                  <span className="w-1 h-1 bg-[var(--gray-200)] rounded-full"></span>
                  <span>$3,800/week</span>
                </div>
                <p className="mt-3 text-sm text-[var(--gray-600)]">
                  3-month in-person SF fellowship applying Claude to open problems in your scientific field. PhD or equivalent STEM research experience required.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-[var(--accent)]">Learn More &rarr;</span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Referral + Auto-Apply Banner */}
      <section className="bg-[var(--cta-bg)] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-white">
              Get referred. Skip the cold apply.
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Sync your LinkedIn, see who you know at every company, and get warm intros to the roles that matter most.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/profile/referrals"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[var(--cta-bg)] text-white font-medium rounded-full hover:bg-[var(--accent-hover)] transition-colors"
            >
              Start Referrals <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              href="/auto-apply/landing"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white/20 text-white font-medium rounded-full hover:bg-white/30 transition-colors"
            >
              Auto-Apply
            </a>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="bg-[var(--gray-50)] pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="bg-[var(--card-bg)] p-6 md:p-8 rounded-2xl border border-[var(--card-border)] animate-pulse"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="h-4 bg-[var(--gray-200)] rounded w-24 mb-3" />
                      <div className="h-6 bg-[var(--gray-200)] rounded w-3/4 mb-3" />
                      <div className="h-4 bg-[var(--gray-200)] rounded w-1/2" />
                    </div>
                    <div className="h-6 bg-[var(--gray-200)] rounded w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : !jobs || jobs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-[var(--gray-600)]">
                No jobs found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All Jobs");
                  setSelectedCompany("");
                  setRemoteOnly(false);
                  setSelectedMobileFilter("");
                  setIsInternational(false);
                  router.replace("/jobs", { scroll: false });
                }}
                className="mt-4 text-[var(--accent)] hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs
                .filter((job) => {
                  // Filter out jobs that are shown in the featured section
                  if (job.company === "JPMorgan" && job.title.includes("Emerging Talent")) return false;
                  if (job.company === "Airbnb" && job.title.includes("Connect Engineering")) return false;
                  if (job.company === "Anthropic" && job.title.includes("Fellows")) return false;
                  return true;
                })
                .map((job) => (
                <button
                  key={job.id}
                  onClick={() => handleJobClick(job)}
                  className="block w-full text-left bg-[var(--card-bg)] p-6 md:p-8 rounded-2xl hover:shadow-lg transition-shadow group border border-[var(--card-border)] cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[var(--accent)] font-medium">
                          {job.company}
                        </span>
                        {connectionCounts[job.companySlug] > 0 && (
                          <span className="text-xs px-2 py-1 bg-[var(--cta-bg)]/10 text-[var(--accent)] rounded-full font-medium">
                            You know {connectionCounts[job.companySlug]} {connectionCounts[job.companySlug] === 1 ? "person" : "people"} here
                          </span>
                        )}
                        {job.remote && (
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                            Remote
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-xl md:text-2xl group-hover:text-[var(--accent)] transition-colors">
                        {job.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[var(--gray-600)]">
                        <span>{job.location}</span>
                        <span className="w-1 h-1 bg-[var(--gray-200)] rounded-full"></span>
                        <span>{job.type}</span>
                        <span className="w-1 h-1 bg-[var(--gray-200)] rounded-full"></span>
                        <span>{job.posted}</span>
                      </div>
                      {job.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {job.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="text-xs px-3 py-1 bg-[var(--gray-100)] text-[var(--gray-600)] rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {connectionCounts[job.companySlug] > 0 && (
                        <a
                          href="/profile/referrals"
                          onClick={(e) => e.stopPropagation()}
                          className="px-5 py-2 text-sm font-medium rounded-full border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--cta-bg)] hover:text-white transition-colors"
                        >
                          Get Referred
                        </a>
                      )}
                      {TARGET_COMPANIES.has(job.company) && (
                        <a
                          href="/auto-apply/landing"
                          onClick={(e) => e.stopPropagation()}
                          className="px-5 py-2 text-sm font-medium rounded-full bg-[var(--cta-bg)] text-white hover:opacity-90 transition-opacity"
                        >
                          Auto Apply
                        </a>
                      )}
                      <div className="flex items-center gap-4">
                      {job.salary && (
                        <span className="text-lg font-medium">{job.salary}</span>
                      )}
                      <svg
                        className="w-6 h-6 text-[var(--gray-200)] group-hover:text-[var(--accent)] transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && !loading && (
            <div className="mt-12 flex justify-center items-center gap-1">
              {/* Previous Arrow */}
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1 || loadingMore}
                className="px-3 py-2 text-[var(--gray-600)] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[var(--foreground)] transition-colors"
              >
                &larr;
              </button>

              {/* Page Numbers */}
              {(() => {
                const pages: (number | string)[] = [];
                const current = pagination.page;
                const total = pagination.totalPages;

                // Always show first page
                pages.push(1);

                // Add ellipsis if needed
                if (current > 3) {
                  pages.push("...");
                }

                // Show pages around current
                for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
                  if (!pages.includes(i)) {
                    pages.push(i);
                  }
                }

                // Add ellipsis if needed
                if (current < total - 2) {
                  pages.push("...");
                }

                // Always show last page
                if (total > 1 && !pages.includes(total)) {
                  pages.push(total);
                }

                return pages.map((page, index) =>
                  typeof page === "string" ? (
                    <span key={`ellipsis-${index}`} className="px-2 text-[var(--gray-400)]">
                      {page}
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      disabled={loadingMore}
                      className={`px-3 py-2 font-medium transition-colors ${
                        page === current
                          ? "text-[var(--accent)]"
                          : "text-[var(--gray-600)] hover:text-[var(--foreground)]"
                      } disabled:opacity-50`}
                    >
                      {page}
                    </button>
                  )
                );
              })()}

              {/* Next Arrow */}
              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages || loadingMore}
                className="px-3 py-2 text-[var(--gray-600)] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[var(--foreground)] transition-colors"
              >
                &rarr;
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
