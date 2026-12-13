import { motion, useReducedMotion } from "framer-motion";
import profileImg from "@/assets/profile.jpg";
import profileWebp from "@/assets/profile.webp";
import { ArrowRight, Download, Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import { EDITORIAL_EASE } from "@/lib/animations";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/priyanshuguptacoder" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/priyanshuguptacoder/" },
  { label: "LeetCode", href: "https://leetcode.com/u/invisiblemanfromheart/" },
  { label: "Codeforces", href: "https://codeforces.com/profile/invisiblemanfromheart" },
  { label: "CodeChef", href: "https://www.codechef.com/users/invisibleman01" },
  { label: "AtCoder", href: "https://atcoder.jp/users/priyanshu_01" },
  { label: "Codolio", href: "https://codolio.com/profile/priyanshuguptacoder" },
];

const headlineLines = [
  "I build useful software",
  "and solve challenging",
  "engineering problems.",
];

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="top"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Identity metadata */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs md:text-[13px] text-[#525760]"
            >
              <span className="font-semibold text-[#121417]">Priyanshu Gupta</span>
              <span aria-hidden="true">/</span>
              <span>CSE Student @ NIT Jalandhar</span>
              <span aria-hidden="true">·</span>
              <span>Full-Stack Developer</span>
              <span aria-hidden="true">·</span>
              <span>Competitive Programmer</span>
            </motion.div>

            {/* Line-by-line headline reveal */}
            <h1
              className="font-display font-bold tracking-[-0.035em] text-[#121417] leading-[1.03]"
              style={{ fontSize: "clamp(2.5rem, 4.9vw, 4.75rem)" }}
            >
              {headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.14 + i * 0.08,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EDITORIAL_EASE }}
              className="max-w-[58ch] text-base md:text-lg leading-relaxed text-[#525760]"
            >
              Focused on full-stack engineering, algorithmic problem solving and creating applications that solve practical problems.
            </motion.p>

            {/* Staggered CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.52, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-[#2457E6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200 shadow-sm"
              >
                Explore Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/Resume.pdf"
                download="Priyanshu_Gupta_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(18,20,23,0.16)] bg-white px-5 py-2.5 text-sm font-medium text-[#121417] hover:border-[#2457E6] hover:text-[#2457E6] active:scale-[0.98] transition-all duration-200"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-[#525760] hover:text-[#121417] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
            </motion.div>

            {/* Social & Coding Profiles */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.62, ease: EDITORIAL_EASE }}
              className="pt-5 border-t border-[rgba(18,20,23,0.10)]"
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#525760] hover:text-[#2457E6] transition-colors duration-200"
                  >
                    {item.label === "GitHub" && <Github className="h-3.5 w-3.5" aria-hidden="true" />}
                    {item.label === "LinkedIn" && <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />}
                    {item.label !== "GitHub" && item.label !== "LinkedIn" && (
                      <ExternalLink
                        className="h-3 w-3 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column: Masked clip-path portrait reveal */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, clipPath: "inset(14% 0% 0% 0%)", scale: 1.02 }
              }
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              transition={{ duration: 0.8, delay: 0.22, ease: EDITORIAL_EASE }}
              className="w-full max-w-[390px] rounded-xl border border-[rgba(18,20,23,0.12)] bg-white p-3.5 shadow-[0_18px_48px_-16px_rgba(18,20,23,0.10)]"
            >
              <div className="aspect-square overflow-hidden rounded-lg bg-[#E8E5DD]">
                <picture>
                  <source srcSet={profileWebp} type="image/webp" />
                  <img
                    src={profileImg}
                    alt="Priyanshu Gupta — Full-Stack Developer at NIT Jalandhar"
                    width={800}
                    height={852}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                    loading="eager"
                    decoding="sync"
                  />
                </picture>
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1 font-mono text-xs text-[#525760]">
                <span className="font-medium text-[#121417]">NIT Jalandhar</span>
                <span>B.Tech CSE</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
