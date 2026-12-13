import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import type { Blog } from "@/data/blogs";

interface BlogCardProps {
  blog: Blog;
  showCover?: boolean;
}

const BlogCard = ({ blog, showCover = false }: BlogCardProps) => (
  <article className="group flex flex-col justify-between rounded-xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] overflow-hidden hover:border-[#2457E6]/50 transition-colors duration-200">
    <div>
      {showCover && (
        <Link
          to={`/blog/${blog.slug}`}
          className="block overflow-hidden border-b border-[rgba(40,34,23,0.08)] bg-[#FAF7F0]"
        >
          <img
            src={blog.coverImage}
            alt={blog.coverAlt}
            loading="lazy"
            className="block w-full h-44 object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </Link>
      )}

      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[11px] font-medium text-[#2457E6]">
            {blog.category}
          </span>
          {blog.metricBadge && (
            <span className="rounded border border-[rgba(40,34,23,0.10)] bg-[#FAF9F5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#1D1C19]">
              {blog.metricBadge}
            </span>
          )}
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-[#1D1C19] mb-2.5 group-hover:text-[#2457E6] transition-colors line-clamp-2">
          <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
        </h3>

        <p className="text-sm leading-relaxed text-[#68645D] mb-4 line-clamp-3">
          {blog.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {blog.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded border border-[rgba(40,34,23,0.08)] bg-[#FAF9F5] px-2 py-0.5 font-mono text-[11px] text-[#68645D]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="px-6 py-4 flex items-center justify-between border-t border-[rgba(40,34,23,0.08)]">
      <div className="flex items-center gap-3 font-mono text-[11px] text-[#68645D]">
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3 w-3" aria-hidden="true" />
          {new Date(blog.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {blog.readTime}
        </span>
      </div>

      <Link
        to={`/blog/${blog.slug}`}
        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#2457E6] hover:text-[#1D4ED8] transition-colors"
        aria-label={`Read ${blog.title}`}
      >
        Read
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  </article>
);

export default BlogCard;
