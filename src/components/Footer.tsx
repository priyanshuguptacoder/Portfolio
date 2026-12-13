import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/animations";

const Footer = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.footer
      id="footer"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="border-t border-[rgba(40,34,23,0.10)] bg-[#F5F1E8] text-[#1D1C19]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-bold text-[#1D1C19]">
            Priyanshu Gupta
          </p>
          <p className="font-mono text-xs text-[#68645D]">
            © {new Date().getFullYear()} · B.Tech CSE, NIT Jalandhar
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#68645D]"
        >
          <a href="/#projects" className="hover:text-[#1D1C19] transition-colors">
            Work
          </a>
          <a href="/#about" className="hover:text-[#1D1C19] transition-colors">
            About
          </a>
          <a href="/#skills" className="hover:text-[#1D1C19] transition-colors">
            Skills
          </a>
          <Link to="/blog" className="hover:text-[#1D1C19] transition-colors">
            Blog
          </Link>
          <a href="/#contact" className="hover:text-[#1D1C19] transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1 rounded-md border border-[rgba(40,34,23,0.10)] bg-[#FFFFFF] px-3 py-1.5 text-[#1D1C19] hover:border-[#2457E6] hover:text-[#2457E6] transition-colors"
          >
            <ArrowUp
              className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            Top
          </button>
        </nav>
      </div>
    </motion.footer>
  );
};

export default Footer;
