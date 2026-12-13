import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Blog } from "@/data/blogs";

interface RelatedPostsProps {
  blogs: Blog[];
}

const RelatedPosts = ({ blogs }: RelatedPostsProps) => {
  if (!blogs.length) return null;

  return (
    <section className="mt-16 pt-10 border-t border-[rgba(40,34,23,0.10)]">
      <h2 className="font-display text-2xl font-bold text-[#1D1C19] mb-6">
        Related Articles
      </h2>
      <div className="grid sm:grid-cols-3 gap-5">
        {blogs.map((blog) => (
          <Link
            key={blog.slug}
            to={`/blog/${blog.slug}`}
            className="group flex flex-col justify-between p-5 rounded-xl border border-[rgba(40,34,23,0.10)] bg-[#FFFEFA] hover:border-[#2457E6]/50 transition-colors"
          >
            <div>
              <span className="font-mono text-[11px] font-medium text-[#2457E6] block mb-2">
                {blog.category}
              </span>
              <p className="font-display text-base font-semibold leading-snug text-[#1D1C19] mb-3 line-clamp-2 group-hover:text-[#2457E6] transition-colors">
                {blog.title}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#68645D] group-hover:text-[#2457E6] transition-colors">
              Read article
              <ArrowRight
                className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RelatedPosts;
