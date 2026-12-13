import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogRenderer from "@/components/blog/BlogRenderer";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { getBlogBySlug, getRelatedBlogs } from "@/data/blogs";

const BlogDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const blog = getBlogBySlug(slug ?? "");
  const related = getRelatedBlogs(slug ?? "");

  useEffect(() => {
    if (!blog) return;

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

    setMeta("description", blog.metaDescription);
    setMeta("og:title", blog.seoTitle, true);
    setMeta("og:description", blog.metaDescription, true);
    setMeta("og:url", `https://www.priyanshuguptaportfolio.online/blog/${blog.slug}`, true);
    setMeta("twitter:title", blog.seoTitle);
    setMeta("twitter:description", blog.metaDescription);

    return () => {
      document.title = "Priyanshu Gupta | Full-Stack Developer · NIT Jalandhar";
      setMeta(
        "description",
        "Priyanshu Gupta is a CSE undergraduate at NIT Jalandhar and full-stack web developer focused on backend development, DSA, competitive programming, and scalable web applications."
      );
      setMeta("og:title", "Priyanshu Gupta | Full-Stack Developer · NIT Jalandhar", true);
      setMeta(
        "og:description",
        "Priyanshu Gupta is a CSE undergraduate at NIT Jalandhar and full-stack web developer focused on backend development, DSA, competitive programming, and scalable web applications.",
        true
      );
      setMeta("twitter:title", "Priyanshu Gupta | Full-Stack Developer · NIT Jalandhar");
      setMeta(
        "twitter:description",
        "Priyanshu Gupta is a CSE undergraduate at NIT Jalandhar and full-stack web developer focused on backend development, DSA, competitive programming, and scalable web applications."
      );
    };
  }, [blog]);

  if (!blog) return <Navigate to="/blog" replace />;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#121417]">
      <Navbar />

      <main className="mx-auto max-w-[780px] px-6 py-14 md:py-20">
        <div className="mb-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#525760] hover:text-[#1D4ED8] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Articles
          </Link>
        </div>

        <header className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[rgba(18,20,23,0.10)] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#1D4ED8]"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1
            className="font-display font-bold text-[#121417] leading-tight tracking-tight mb-5"
            style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}
          >
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#525760] pb-8 border-b border-[rgba(18,20,23,0.10)]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {new Date(blog.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {blog.readTime}
            </span>
          </div>
        </header>

        <article>
          <BlogRenderer content={blog.content} />
        </article>

        <RelatedPosts blogs={related} />

        <div className="mt-12 pt-8 border-t border-[rgba(18,20,23,0.10)]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#525760] hover:text-[#1D4ED8] transition-colors"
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
