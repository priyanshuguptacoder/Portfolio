import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, Share2, Check, List } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogRenderer from "@/components/blog/BlogRenderer";
import { extractHeadings } from "@/components/blog/markdownUtils";
import RelatedPosts from "@/components/blog/RelatedPosts";
import {
  getBlogBySlug,
  getRelatedBlogs,
  resolveLegacySlug,
} from "@/data/blogs";
import { EDITORIAL_EASE, maskReveal } from "@/lib/animations";

const SITE_ORIGIN = "https://www.priyanshuguptaportfolio.online";

const BlogDetailPage = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const legacyTarget = resolveLegacySlug(slug);
  const blog = legacyTarget ? undefined : getBlogBySlug(slug);
  const related = blog ? getRelatedBlogs(blog.slug) : [];
  const headings = blog ? extractHeadings(blog.content) : [];

  const [readingProgress, setReadingProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  useEffect(() => {
    if (!blog) return;

    const articleUrl = `${SITE_ORIGIN}/blog/${blog.slug}`;
    const absoluteCover = blog.coverImage.startsWith("http")
      ? blog.coverImage
      : `${SITE_ORIGIN}${blog.coverImage}`;

    document.title = `${blog.seoTitle} | Priyanshu Gupta`;

    const setMeta = (name: string, content: string, prop = false) => {
      const selector = prop ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        if (prop) {
          el.setAttribute("property", name);
        } else {
          el.setAttribute("name", name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) canonical.setAttribute("href", articleUrl);

    setMeta("description", blog.metaDescription);
    setMeta("og:type", "article", true);
    setMeta("og:title", blog.seoTitle, true);
    setMeta("og:description", blog.metaDescription, true);
    setMeta("og:url", articleUrl, true);
    setMeta("og:image", absoluteCover, true);
    setMeta("article:published_time", blog.date, true);
    if (blog.updatedDate) {
      setMeta("article:modified_time", blog.updatedDate, true);
    }
    setMeta("twitter:title", blog.seoTitle);
    setMeta("twitter:description", blog.metaDescription);
    setMeta("twitter:image", absoluteCover);

    const ldScript = document.createElement("script");
    ldScript.type = "application/ld+json";
    ldScript.id = "article-jsonld";
    ldScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": articleUrl,
      },
      headline: blog.title,
      description: blog.metaDescription,
      image: absoluteCover,
      datePublished: blog.date,
      dateModified: blog.updatedDate ?? blog.date,
      keywords: blog.tags.join(", "),
      url: articleUrl,
      author: {
        "@type": "Person",
        name: "Priyanshu Gupta",
        url: SITE_ORIGIN,
      },
      publisher: {
        "@type": "Person",
        name: "Priyanshu Gupta",
        url: SITE_ORIGIN,
      },
    });
    document.head.appendChild(ldScript);

    return () => {
      const homeTitle = "Priyanshu Gupta | NIT Jalandhar CSE Student & Full-Stack Developer";
      const homeDesc =
        "Priyanshu Gupta is a second-year CSE undergraduate at NIT Jalandhar, full-stack developer and competitive programmer with 1,600+ problems solved. LeetCode Knight and Codeforces Specialist, seeking software engineering internships.";
      document.title = homeTitle;
      if (canonical) canonical.setAttribute("href", `${SITE_ORIGIN}/`);
      setMeta("description", homeDesc);
      setMeta("og:type", "website", true);
      setMeta("og:title", homeTitle, true);
      setMeta("og:description", homeDesc, true);
      setMeta("og:url", `${SITE_ORIGIN}/`, true);
      setMeta("og:image", `${SITE_ORIGIN}/og-image.png`, true);
      setMeta("twitter:title", homeTitle);
      setMeta("twitter:description", homeDesc);
      setMeta("twitter:image", `${SITE_ORIGIN}/og-image.png`);
      ldScript.remove();
    };
  }, [blog]);

  if (legacyTarget) {
    return <Navigate to={`/blog/${legacyTarget}`} replace />;
  }

  if (!blog) {
    return <Navigate to="/blog" replace />;
  }

  const handleCopyUrl = async () => {
    const shareUrl = `${SITE_ORIGIN}/blog/${blog.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1D1C19]">
      {/* Reading Progress Bar */}
      <div
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(readingProgress)}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#2457E6] transition-[width] duration-75"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <Navbar />

      <main className="mx-auto max-w-[1200px] px-6 md:px-10 py-12 md:py-16">
        <div className="mb-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#68645D] hover:text-[#2457E6] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Articles
          </Link>
        </div>

        {/* Article Header */}
        <header className="max-w-[820px] space-y-5 pb-10 border-b border-[rgba(40,34,23,0.10)]">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="font-medium text-[#2457E6]">{blog.category}</span>
            {blog.metricBadge && (
              <span className="rounded border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1C19]">
                {blog.metricBadge}
              </span>
            )}
          </div>

          <h1
            className="font-display font-bold text-[#1D1C19] leading-[1.08] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.125rem)" }}
          >
            {blog.title}
          </h1>

          <p className="text-lg md:text-xl text-[#68645D] leading-relaxed">
            {blog.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 font-mono text-xs text-[#68645D]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-medium text-[#1D1C19]">By Priyanshu Gupta</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {new Date(blog.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              {blog.updatedDate && (
                <span>
                  Updated{" "}
                  {new Date(blog.updatedDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {blog.readTime}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(40,34,23,0.14)] bg-[#FFFEFA] px-3 py-1.5 text-xs font-medium text-[#1D1C19] hover:border-[#2457E6] hover:text-[#2457E6] transition-colors"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] px-2.5 py-0.5 font-mono text-[11px] text-[#68645D]"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Cover Image */}
        <motion.div
          variants={prefersReducedMotion ? undefined : maskReveal}
          initial="hidden"
          animate="visible"
          className="my-10 max-w-[920px] overflow-hidden rounded-2xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] p-2.5 shadow-[0_10px_30px_rgba(40,34,23,0.05)]"
        >
          <img
            src={blog.coverImage}
            alt={blog.coverAlt}
            loading="eager"
            className="block w-full h-auto max-h-[460px] object-cover object-top rounded-xl"
          />
        </motion.div>

        {/* Mobile Table of Contents */}
        {headings.length >= 2 && (
          <div className="lg:hidden mb-8 rounded-xl border border-[rgba(40,34,23,0.12)] bg-[#FFFEFA] p-4">
            <button
              type="button"
              onClick={() => setTocOpenMobile((prev) => !prev)}
              aria-expanded={tocOpenMobile}
              className="flex w-full items-center justify-between font-mono text-xs font-semibold text-[#1D1C19]"
            >
              <span className="inline-flex items-center gap-2">
                <List className="h-4 w-4 text-[#2457E6]" aria-hidden="true" />
                Table of Contents ({headings.length})
              </span>
              <span>{tocOpenMobile ? "Hide" : "Show"}</span>
            </button>
            {tocOpenMobile && (
              <ul className="mt-3 space-y-2 border-t border-[rgba(40,34,23,0.08)] pt-3 text-sm">
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                    <a
                      href={`#${h.id}`}
                      onClick={() => setTocOpenMobile(false)}
                      className="text-[#68645D] hover:text-[#2457E6] transition-colors"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Two-column Reading Grid (Article Body ~760px + Sticky TOC) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="lg:col-span-8 max-w-[780px] min-w-0"
          >
            <BlogRenderer content={blog.content} />
          </motion.article>

          {headings.length >= 2 && (
            <aside
              aria-label="Table of contents"
              className="hidden lg:block lg:col-span-4 sticky top-24 rounded-xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] p-5"
            >
              <p className="font-mono text-xs font-semibold text-[#2457E6] uppercase tracking-wider mb-3">
                In This Article
              </p>
              <nav>
                <ul className="space-y-2 text-sm">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-3 text-xs" : ""}>
                      <a
                        href={`#${h.id}`}
                        className="block text-[#68645D] hover:text-[#1D1C19] transition-colors leading-snug"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}
        </div>

        <RelatedPosts blogs={related} />

        <div className="mt-12 pt-8 border-t border-[rgba(40,34,23,0.10)]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#68645D] hover:text-[#2457E6] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to all articles
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetailPage;
