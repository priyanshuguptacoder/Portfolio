import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/blog/BlogCard";
import { blogs } from "@/data/blogs";

const BlogListPage = () => {
  useEffect(() => {
    document.title = "Blog | Priyanshu Gupta – DSA, Backend & System Design";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "Articles on DSA, LeetCode problem solving, backend development with Node.js, and system design by Priyanshu Gupta."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#121417]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-20">
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#525760] hover:text-[#1D4ED8] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>
        </div>

        <header className="mb-12 pb-10 border-b border-[rgba(18,20,23,0.10)]">
          <p className="font-mono text-xs font-medium text-[#1D4ED8] mb-2">
            Writing &amp; Engineering Notes
          </p>
          <h1
            className="font-display font-bold tracking-[-0.03em] text-[#121417]"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.25rem)" }}
          >
            Blog
          </h1>
          <p className="mt-3 max-w-[60ch] text-base text-[#525760] leading-relaxed">
            Articles on DSA patterns, LeetCode problem solving, backend development, and system design.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, i) => (
            <BlogCard key={blog.slug} blog={blog} index={i} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogListPage;
