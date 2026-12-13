import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import {
  blogs,
  getPrimaryFeaturedBlog,
  getSupportingFeaturedBlogs,
  type Blog,
} from "@/data/blogs";
import { EDITORIAL_EASE, VIEWPORT_ONCE, staggerContainer, fadeUpItem } from "@/lib/animations";

interface WritingPreviewProps {
  primaryBlog?: Blog;
  supportingBlogs?: Blog[];
  totalCount?: number;
}

const WritingPreview = ({
  primaryBlog,
  supportingBlogs,
  totalCount = blogs.length,
}: WritingPreviewProps) => {
  const primary = primaryBlog ?? getPrimaryFeaturedBlog();
  const supporting = supportingBlogs ?? getSupportingFeaturedBlogs();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="writing"
      className="border-b border-[rgba(40,34,23,0.10)] bg-[#F7F3E8]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[rgba(40,34,23,0.10)]"
        >
          <div>
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
              05 / Writing
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-[#1D1C19] leading-[1.08]"
              style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
            >
              Engineering Notes &amp; Articles
            </h2>
          </div>

          <Link
            to="/blog"
            className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2457E6] hover:text-[#1D4ED8] transition-colors"
          >
            Explore all articles ({totalCount})
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Dominant Primary Featured Story */}
          <motion.article
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="lg:col-span-7 group flex flex-col justify-between rounded-2xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] overflow-hidden hover:border-[#2457E6]/50 transition-colors duration-200 shadow-[0_10px_32px_rgba(40,34,23,0.04)]"
          >
            <div>
              <Link to={`/blog/${primary.slug}`} className="block overflow-hidden border-b border-[rgba(40,34,23,0.08)] bg-[#FAF7F0]">
                <img
                  src={primary.coverImage}
                  alt={primary.coverAlt}
                  width={1200}
                  height={630}
                  loading="lazy"
                  className="block w-full h-56 sm:h-64 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </Link>

              <div className="p-6 md:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-medium text-[#2457E6]">{primary.category}</span>
                  {primary.metricBadge && (
                    <span className="rounded border border-[rgba(40,34,23,0.10)] bg-[#FAF9F5] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1C19]">
                      {primary.metricBadge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl md:text-[28px] font-bold leading-[1.18] tracking-tight text-[#1D1C19] group-hover:text-[#2457E6] transition-colors">
                  <Link to={`/blog/${primary.slug}`}>{primary.title}</Link>
                </h3>

                <p className="text-sm md:text-base leading-relaxed text-[#68645D]">
                  {primary.description}
                </p>
              </div>
            </div>

            <div className="px-6 md:px-8 py-4 border-t border-[rgba(40,34,23,0.08)] flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#68645D]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {new Date(primary.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {primary.readTime}
                </span>
              </div>

              <Link
                to={`/blog/${primary.slug}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#2457E6] hover:text-[#1D4ED8] transition-colors"
              >
                Read story
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>

          {/* Two Supporting Achievement Stories */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {supporting.map((post) => (
              <motion.article
                key={post.slug}
                variants={prefersReducedMotion ? undefined : fadeUpItem}
                className="group flex-1 flex flex-col justify-between rounded-2xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] p-6 hover:border-[#2457E6]/50 transition-colors duration-200 shadow-[0_8px_24px_rgba(40,34,23,0.03)]"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-medium text-[#2457E6]">{post.category}</span>
                    {post.metricBadge && (
                      <span className="rounded border border-[rgba(40,34,23,0.10)] bg-[#FAF9F5] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1C19]">
                        {post.metricBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold leading-snug text-[#1D1C19] group-hover:text-[#2457E6] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="text-sm leading-relaxed text-[#68645D] line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[rgba(40,34,23,0.08)] flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#68645D]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-[#2457E6] hover:text-[#1D4ED8] transition-colors"
                  >
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WritingPreview;
