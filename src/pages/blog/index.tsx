import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Clock, Search, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/blog/BlogCard";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  blogs,
  getPrimaryFeaturedBlog,
  getSupportingFeaturedBlogs,
  filterAndSearchBlogs,
} from "@/data/blogs";
import {
  PORTFOLIO_STATS,
  formatProblemCountFormatted,
  formatRatingWithCommas,
  type PortfolioStats,
} from "@/lib/portfolioStats";
import { EDITORIAL_EASE, maskReveal, fadeUpItem, staggerContainer } from "@/lib/animations";

interface BlogListPageProps {
  stats?: PortfolioStats;
}

const BlogListPage = ({ stats = PORTFOLIO_STATS }: BlogListPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const primary = getPrimaryFeaturedBlog();
  const supporting = getSupportingFeaturedBlogs();
  const isFilteredView = selectedCategory !== "All" || searchQuery.trim().length > 0;
  const filteredBlogs = filterAndSearchBlogs(selectedCategory, searchQuery);

  const engineeringAndGuides = blogs.filter(
    (b) => b.featured === false && b.archive === false
  );
  const archivedTutorials = blogs.filter((b) => b.archive === true);

  useEffect(() => {
    const blogTitle = "Writing & Engineering Journal | Priyanshu Gupta";
    const blogDesc = `Insights from competitive programming (${formatProblemCountFormatted(stats.total.problemsSolved)} problems solved, LeetCode ${stats.leetcode.tier} ${formatRatingWithCommas(stats.leetcode.rating)}, Codeforces ${stats.codeforces.tier} ${formatRatingWithCommas(stats.codeforces.rating)}), full-stack engineering case studies, and DSA guides.`;
    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;

    document.title = blogTitle;
    if (canonical) canonical.setAttribute("href", "https://www.priyanshuguptaportfolio.online/blog");

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", blogDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", blogTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", blogDesc);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", "https://www.priyanshuguptaportfolio.online/blog");

    return () => {
      if (canonical) canonical.setAttribute("href", "https://www.priyanshuguptaportfolio.online/");
    };
  }, [stats]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1D1C19]">
      <Navbar />

      {/* SECTION A: BLOG HERO */}
      <section className="border-b border-[rgba(40,34,23,0.10)] bg-[#FAF9F5]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#68645D] hover:text-[#2457E6] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Portfolio
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="lg:col-span-8 space-y-4"
            >
              <p className="font-mono text-xs md:text-[13px] font-medium tracking-wider text-[#2457E6]">
                WRITING / ENGINEERING JOURNAL
              </p>
              <h1
                className="font-display font-bold tracking-[-0.035em] text-[#1D1C19] leading-[1.05]"
                style={{ fontSize: "clamp(2.35rem, 4.5vw, 3.75rem)" }}
              >
                Notes from building, solving and learning.
              </h1>
              <p className="max-w-[58ch] text-base md:text-lg text-[#68645D] leading-relaxed">
                Insights from competitive programming, full-stack engineering and the software products I build.
              </p>
            </motion.div>

            {/* Credibility Strip (Centralized Stats) */}
            <div className="lg:col-span-4 rounded-xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] p-5 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#68645D]">Total Solved</span>
                <span className="font-semibold text-[#1D1C19]">
                  {stats.total.problemsSolved}+ Problems Solved
                </span>
              </div>
              <div className="border-t border-[rgba(40,34,23,0.08)] pt-2.5 flex items-center justify-between">
                <span className="text-[#68645D]">LeetCode</span>
                <span className="font-semibold text-[#B45309]">
                  {stats.leetcode.tier} · {stats.leetcode.rating}
                </span>
              </div>
              <div className="border-t border-[rgba(40,34,23,0.08)] pt-2.5 flex items-center justify-between">
                <span className="text-[#68645D]">Codeforces</span>
                <span className="font-semibold text-[#0369A1]">
                  {stats.codeforces.tier} · {stats.codeforces.rating}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: PRIMARY FEATURED ARTICLE */}
      <section className="border-b border-[rgba(40,34,23,0.10)] bg-[#F3EEDF]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="rounded bg-[#2457E6] px-2.5 py-1 text-[11px] font-semibold text-white">
                  Featured Essay
                </span>
                <span className="font-medium text-[#2457E6]">{primary.category}</span>
                {primary.metricBadge && (
                  <span className="text-[#68645D]">· {primary.metricBadge}</span>
                )}
              </div>

              <h2
                className="font-display font-bold tracking-[-0.03em] text-[#1D1C19] leading-[1.1]"
                style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)" }}
              >
                <Link to={`/blog/${primary.slug}`} className="hover:text-[#2457E6] transition-colors">
                  {primary.title}
                </Link>
              </h2>

              <p className="text-base md:text-[17px] leading-relaxed text-[#68645D]">
                {primary.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#68645D] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {new Date(primary.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {primary.readTime}
                </span>
              </div>

              <div className="pt-2">
                <Link
                  to={`/blog/${primary.slug}`}
                  className="group inline-flex items-center gap-2 rounded-md bg-[#2457E6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                >
                  Read article
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>

            <motion.div
              variants={prefersReducedMotion ? undefined : maskReveal}
              initial="hidden"
              animate="visible"
              className="lg:col-span-6"
            >
              <Link
                to={`/blog/${primary.slug}`}
                className="group block overflow-hidden rounded-2xl border border-[rgba(40,34,23,0.12)] bg-[#FFFEFA] p-2.5 shadow-[0_12px_36px_rgba(40,34,23,0.06)]"
              >
                <div className="overflow-hidden rounded-xl border border-[rgba(40,34,23,0.08)]">
                  <img
                    src={primary.coverImage}
                    alt={primary.coverAlt}
                    width={1200}
                    height={630}
                    loading="eager"
                    className="block w-full h-auto transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION C: TWO SUPPORTING ACHIEVEMENT ARTICLES */}
      <section className="border-b border-[rgba(40,34,23,0.10)] bg-[#FAF9F5]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {supporting.map((article, idx) => {
              const isLeetCode = article.category === "LeetCode";
              const accentBorder = isLeetCode
                ? "border-t-[#B45309]"
                : "border-t-[#0369A1]";
              const badgeColors = isLeetCode
                ? "border-amber-700/25 bg-amber-50 text-amber-900"
                : "border-cyan-700/25 bg-cyan-50 text-cyan-900";

              return (
                <motion.article
                  key={article.slug}
                  variants={prefersReducedMotion ? undefined : fadeUpItem}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: idx * 0.08 }}
                  className={`group flex flex-col justify-between rounded-2xl border border-[rgba(40,34,23,0.10)] border-t-[3px] ${accentBorder} bg-[#FFFEFA] overflow-hidden hover:border-[rgba(40,34,23,0.22)] transition-colors`}
                >
                  <div>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="block overflow-hidden border-b border-[rgba(40,34,23,0.08)]"
                    >
                      <img
                        src={article.coverImage}
                        alt={article.coverAlt}
                        width={1200}
                        height={630}
                        loading="lazy"
                        className="block w-full h-48 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </Link>

                    <div className="p-6 md:p-7 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-[#2457E6]">
                          {article.category}
                        </span>
                        {article.metricBadge && (
                          <span
                            className={`rounded-md border px-2.5 py-0.5 font-mono text-xs font-semibold ${badgeColors}`}
                          >
                            {article.metricBadge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-2xl font-bold leading-snug text-[#1D1C19] group-hover:text-[#2457E6] transition-colors">
                        <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                      </h3>

                      <p className="text-sm md:text-base leading-relaxed text-[#68645D]">
                        {article.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 md:px-7 py-4 border-t border-[rgba(40,34,23,0.08)] flex items-center justify-between font-mono text-xs text-[#68645D]">
                    <span>{article.readTime}</span>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#2457E6] hover:text-[#1D4ED8] transition-colors"
                    >
                      Read article
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D: EXPLORE ARTICLES (FILTERS + SEARCH) */}
      <section className="border-b border-[rgba(40,34,23,0.10)] bg-[#FAF9F5]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-16 space-y-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter articles by category"
              className="flex flex-wrap gap-2"
            >
              {BLOG_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                      active
                        ? "text-white"
                        : "border border-[rgba(40,34,23,0.12)] bg-[#FFFEFA] text-[#68645D] hover:text-[#1D1C19]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : "blog-filter-pill"}
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#2457E6]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Real-time Search */}
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#68645D]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search titles, topics, tags..."
                aria-label="Search blog articles"
                className="w-full rounded-lg border border-[rgba(40,34,23,0.14)] bg-[#FFFEFA] py-2.5 pl-10 pr-9 text-sm text-[#1D1C19] placeholder:text-[#68645D]/70 focus:border-[#2457E6] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#68645D] hover:text-[#1D1C19]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filtered Results OR Structured Engineering Case Studies */}
          {isFilteredView ? (
            filteredBlogs.length > 0 ? (
              <div className="space-y-6">
                <p className="font-mono text-xs text-[#68645D]">
                  Showing {filteredBlogs.length}{" "}
                  {filteredBlogs.length === 1 ? "article" : "articles"}
                  {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
                  {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ""}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBlogs.map((blog) => (
                    <BlogCard key={blog.slug} blog={blog} showCover />
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[rgba(40,34,23,0.12)] bg-[#FFFEFA] p-12 text-center space-y-4">
                <p className="font-display text-xl font-bold text-[#1D1C19]">
                  No matching articles found
                </p>
                <p className="text-sm text-[#68645D] max-w-md mx-auto">
                  No posts matched your current category or search query. Try clearing the search filter to browse all {blogs.length} articles.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-2 rounded-md bg-[#2457E6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                >
                  Reset filters
                </button>
              </div>
            )
          ) : (
            <div className="space-y-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[rgba(40,34,23,0.10)] pb-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#2457E6]">
                    Case Studies &amp; Methodology
                  </p>
                  <h2 className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#1D1C19]">
                    Engineering &amp; Problem-Solving Deep Dives
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#68645D]">
                  {engineeringAndGuides.length} articles
                </span>
              </div>

              <motion.div
                variants={prefersReducedMotion ? undefined : staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {engineeringAndGuides.map((blog) => (
                  <BlogCard key={blog.slug} blog={blog} showCover />
                ))}
              </motion.div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION E: COMPLETE TECHNICAL ARCHIVE */}
      {!isFilteredView && (
        <section className="border-b border-[rgba(40,34,23,0.10)] bg-[#E9E2D4]/70">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-20 space-y-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[rgba(40,34,23,0.12)] pb-5">
              <div>
                <p className="font-mono text-xs font-medium text-[#2457E6]">
                  Fundamentals &amp; Reference Guides
                </p>
                <h2 className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#1D1C19]">
                  Technical Archive
                </h2>
              </div>
              <span className="font-mono text-xs text-[#68645D]">
                {archivedTutorials.length} foundational tutorials
              </span>
            </div>

            <div className="divide-y divide-[rgba(40,34,23,0.12)] rounded-2xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA]">
              {archivedTutorials.map((article) => (
                <article
                  key={article.slug}
                  className="group p-6 md:px-8 md:py-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center hover:bg-[#FAF9F5] transition-colors"
                >
                  <div className="lg:col-span-3 space-y-1 font-mono text-xs">
                    <span className="block font-medium text-[#2457E6]">
                      {article.category}
                    </span>
                    <span className="block text-[#68645D]">
                      {new Date(article.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}{" "}
                      · {article.readTime}
                    </span>
                  </div>

                  <div className="lg:col-span-7 space-y-1.5">
                    <h3 className="font-display text-lg md:text-xl font-bold text-[#1D1C19] group-hover:text-[#2457E6] transition-colors">
                      <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-sm text-[#68645D] line-clamp-2">
                      {article.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[rgba(40,34,23,0.08)] bg-[#FAF9F5] px-2 py-0.5 font-mono text-[11px] text-[#68645D]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2457E6] hover:text-[#1D4ED8] transition-colors"
                    >
                      Read article
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogListPage;
