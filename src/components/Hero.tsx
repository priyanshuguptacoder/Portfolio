import { motion, useReducedMotion } from "framer-motion";
import profileImg from "@/assets/profile.jpg";
import { ArrowRight, Download, Mail, Github, Linkedin, ExternalLink } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/priyanshuguptacoder" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/priyanshuguptacoder/" },
  { label: "LeetCode", href: "https://leetcode.com/u/invisiblemanfromheart/" },
  { label: "Codeforces", href: "https://codeforces.com/profile/invisiblemanfromheart" },
  { label: "CodeChef", href: "https://www.codechef.com/users/invisibleman01" },
  { label: "AtCoder", href: "https://atcoder.jp/users/priyanshu_01" },
];

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  const enterProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="top"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Identity, headline, CTAs & profiles */}
          <motion.div {...enterProps} className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#525760]">
              <span className="font-semibold text-[#121417]">Priyanshu Gupta</span>
              <span aria-hidden="true">/</span>
              <span>CSE Student @ NIT Jalandhar</span>
              <span aria-hidden="true">·</span>
              <span>Full-Stack Developer</span>
              <span aria-hidden="true">·</span>
              <span>Competitive Programmer</span>
            </div>

            <h1
              className="font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.06]"
              style={{ fontSize: "clamp(2.35rem, 4.4vw, 4rem)" }}
            >
              I build useful software and solve challenging engineering problems.
            </h1>

            <p className="max-w-[60ch] text-base md:text-lg leading-relaxed text-[#525760]">
              Focused on full-stack development, algorithmic problem solving and building applications that solve practical problems.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors shadow-sm"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/Resume.pdf"
                download="Priyanshu_Gupta_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(18,20,23,0.16)] bg-white px-5 py-2.5 text-sm font-medium text-[#121417] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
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
            </div>

            {/* Verified social & coding profiles */}
            <div className="pt-5 border-t border-[rgba(18,20,23,0.10)]">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#525760] hover:text-[#1D4ED8] transition-colors"
                  >
                    {item.label === "GitHub" && <Github className="h-3.5 w-3.5" aria-hidden="true" />}
                    {item.label === "LinkedIn" && <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />}
                    {item.label !== "GitHub" && item.label !== "LinkedIn" && (
                      <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column: Refined portrait frame */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.985 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[380px] rounded-xl border border-[rgba(18,20,23,0.12)] bg-white p-3.5 shadow-[0_12px_36px_-12px_rgba(18,20,23,0.10)]">
              <div className="aspect-[4/4] overflow-hidden rounded-lg bg-[#F2F0EA]">
                <img
                  src={profileImg}
                  alt="Priyanshu Gupta — Full-Stack Developer at NIT Jalandhar"
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1 font-mono text-xs text-[#525760]">
                <span className="font-medium text-[#121417]">NIT Jalandhar</span>
                <span>B.Tech CSE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
