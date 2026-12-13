import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Blog } from "@/data/blogs";

interface RelatedPostsProps {
  blogs: Blog[];
}

const RelatedPosts = ({ blogs }: RelatedPostsProps) => {
  if (!blogs.length) return null;

  return (
    <section className="mt-16 pt-10 border-t border-[rgba(18,20,23,0.10)]">
      <h2 className="font-display text-xl font-bold text-[#121417] mb-6">
        Related Articles
      </h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {blogs.map((blog) => (
          <Link
            key={blog.slug}
            to={`/blog/${blog.slug}`}
            className="group flex flex-col justify-between p-5 rounded-xl border border-[rgba(18,20,23,0.10)] bg-white hover:border-[#1D4ED8]/50 transition-colors"
          >
            <div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {blog.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] text-[#1D4ED8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="font-display text-sm font-semibold leading-snug text-[#121417] mb-3 line-clamp-2 group-hover:text-[#1D4ED8] transition-colors">
                {blog.title}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#525760] group-hover:text-[#1D4ED8] transition-colors">
              Read article
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RelatedPosts;
