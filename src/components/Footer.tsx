import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-[#101114] text-[#F5F5F0]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-bold text-[#F5F5F0]">
            Priyanshu Gupta
          </p>
          <p className="font-mono text-xs text-[#9CA3AF]">
            © {new Date().getFullYear()} · B.Tech CSE, NIT Jalandhar
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#9CA3AF]"
        >
          <a href="/#projects" className="hover:text-[#F5F5F0] transition-colors">
            Work
          </a>
          <a href="/#about" className="hover:text-[#F5F5F0] transition-colors">
            About
          </a>
          <a href="/#skills" className="hover:text-[#F5F5F0] transition-colors">
            Skills
          </a>
          <Link to="/blog" className="hover:text-[#F5F5F0] transition-colors">
            Blog
          </Link>
          <a href="/#contact" className="hover:text-[#F5F5F0] transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-md border border-[rgba(245,245,240,0.16)] bg-[#181A1F] px-2.5 py-1 text-[#F5F5F0] hover:border-[#60A5FA] hover:text-[#60A5FA] transition-colors"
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
