import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("#top");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isBlog = location.pathname.startsWith("/blog");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-80px 0px -45% 0px" }
    );

    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);

    if (isHome) {
      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActive("#top");
        return;
      }
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        if (href === "#top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[rgba(40,34,23,0.12)] text-[#1D1C19]"
          : "bg-[#FAF9F5]/85 backdrop-blur-sm border-b border-[rgba(40,34,23,0.06)] text-[#1D1C19]"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1280px] items-center justify-between px-6 md:px-10 py-3.5"
      >
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-base md:text-lg font-bold tracking-tight text-[#1D1C19] hover:text-[#2457E6] transition-colors"
        >
          Priyanshu Gupta
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = isHome && active === link.href;
            return (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#1D1C19]"
                    : "text-[#68645D] hover:text-[#1D1C19]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "nav-active-underline"}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#2457E6]"
                  />
                )}
              </a>
            );
          })}

          <Link
            to="/blog"
            className={`relative py-1 text-sm font-medium transition-colors ${
              isBlog
                ? "text-[#1D1C19]"
                : "text-[#68645D] hover:text-[#1D1C19]"
            }`}
          >
            Blog
            {isBlog && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#2457E6]"
              />
            )}
          </Link>

          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(40,34,23,0.16)] bg-[#FFFEFA] px-3.5 py-1.5 text-sm font-medium text-[#1D1C19] hover:border-[#2457E6] hover:text-[#2457E6] transition-colors"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded-md border border-[rgba(40,34,23,0.14)] bg-[#FFFEFA] p-2 text-[#1D1C19] hover:border-[#2457E6] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-[rgba(40,34,23,0.12)] bg-[#FAF9F5] px-6 py-5"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = isHome && active === link.href;
              return (
                <a
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`py-1.5 text-sm font-medium transition-colors ${
                    isActive ? "text-[#2457E6]" : "text-[#68645D] hover:text-[#1D1C19]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className={`py-1.5 text-sm font-medium transition-colors ${
                isBlog ? "text-[#2457E6]" : "text-[#68645D] hover:text-[#1D1C19]"
              }`}
            >
              Blog
            </Link>
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-md border border-[rgba(40,34,23,0.16)] bg-[#FFFEFA] px-4 py-2 text-sm font-medium text-[#1D1C19] hover:border-[#2457E6] hover:text-[#2457E6] transition-colors"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
