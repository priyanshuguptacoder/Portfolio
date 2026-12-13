import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogs } from "@/data/blogs";

const WritingPreview = () => {
  const featuredPosts = blogs.slice(0, 3);

  return (
    <section
      id="writing"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[rgba(18,20,23,0.10)]">
          <div>
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              05 / Writing
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.025em] text-[#121417]"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)" }}
            >
              Engineering Notes &amp; Articles
            </h2>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
          >
            View all articles ({blogs.length})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.10)] bg-white p-6 hover:border-[#1D4ED8]/50 transition-colors"
            >
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[rgba(18,20,23,0.10)] bg-[#FAF9F5] px-2 py-0.5 font-mono text-[11px] text-[#525760]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-[#121417] group-hover:text-[#1D4ED8] transition-colors line-clamp-2">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525760] line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(18,20,23,0.08)] flex items-center justify-between font-mono text-[11px] text-[#525760]">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WritingPreview;
