import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { Blog } from "@/data/blogs";

interface BlogCardProps {
  blog: Blog;
  index?: number;
}

const BlogCard = ({ blog }: BlogCardProps) => (
  <article className="group flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.10)] bg-white p-6 hover:border-[#1D4ED8]/50 transition-colors">
    <div>
      <div className="flex flex-wrap gap-1.5 mb-3.5">
        {blog.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded border border-[rgba(18,20,23,0.10)] bg-[#FAF9F5] px-2.5 py-0.5 font-mono text-[11px] text-[#525760]"
          >
            {tag}
          </span>
        ))}
      </div>

      <h2 className="font-display text-lg font-bold leading-snug text-[#121417] mb-2.5 group-hover:text-[#1D4ED8] transition-colors line-clamp-2">
        <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
      </h2>

      <p className="text-sm leading-relaxed text-[#525760] mb-5 line-clamp-3">
        {blog.description}
      </p>
    </div>

    <div className="flex items-center justify-between pt-4 border-t border-[rgba(18,20,23,0.08)]">
      <div className="flex items-center gap-3 font-mono text-[11px] text-[#525760]">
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
        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
        aria-label={`Read ${blog.title}`}
      >
        Read
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  </article>
);

export default BlogCard;
