import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogs } from "@/data/blogs";
import { EDITORIAL_EASE, VIEWPORT_ONCE, staggerContainer, fadeUpItem } from "@/lib/animations";

const WritingPreview = () => {
  const featuredPosts = blogs.slice(0, 3);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="writing"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#E8E5DD]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[rgba(18,20,23,0.12)]"
        >
          <div>
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
              05 / Writing
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.08]"
              style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
            >
              Engineering Notes &amp; Articles
            </h2>
          </div>

          <Link
            to="/blog"
            className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2457E6] hover:text-[#1D4ED8] transition-colors"
          >
            View all articles ({blogs.length})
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
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {featuredPosts.map((post) => (
            <motion.article
              key={post.slug}
              variants={prefersReducedMotion ? undefined : fadeUpItem}
              className="group flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.10)] bg-[#FFFFFF] p-6 hover:border-[#2457E6]/50 hover:scale-[1.01] transition-all duration-200"
            >
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[rgba(18,20,23,0.10)] bg-[#FAF9F5] px-2.5 py-0.5 font-mono text-[11px] text-[#525760]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-[#121417] group-hover:text-[#2457E6] transition-colors line-clamp-2">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525760] line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(18,20,23,0.08)] flex items-center justify-between font-mono text-xs text-[#525760]">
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
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WritingPreview;
