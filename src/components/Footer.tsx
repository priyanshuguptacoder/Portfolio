import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FAF9F5]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-bold text-[#121417]">
            Priyanshu Gupta
          </p>
          <p className="font-mono text-xs text-[#525760]">
            © {new Date().getFullYear()} · B.Tech CSE, NIT Jalandhar
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#525760]">
          <a href="/#projects" className="hover:text-[#121417] transition-colors">
            Work
          </a>
          <a href="/#about" className="hover:text-[#121417] transition-colors">
            About
          </a>
          <a href="/#skills" className="hover:text-[#121417] transition-colors">
            Skills
          </a>
          <Link to="/blog" className="hover:text-[#121417] transition-colors">
            Blog
          </Link>
          <a href="/#contact" className="hover:text-[#121417] transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-md border border-[rgba(18,20,23,0.14)] bg-white px-2.5 py-1 text-[#121417] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
          >
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            Top
          </button>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
