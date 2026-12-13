import { motion, useReducedMotion } from "framer-motion";
import { Mail, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { trackContactClick } from "@/lib/analytics";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/animations";

const codingProfiles = [
  { label: "LeetCode", href: "https://leetcode.com/u/invisiblemanfromheart/" },
  { label: "Codeforces", href: "https://codeforces.com/profile/invisiblemanfromheart" },
  { label: "CodeChef", href: "https://www.codechef.com/users/invisibleman01" },
  { label: "AtCoder", href: "https://atcoder.jp/users/priyanshu_01" },
];

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative border-b border-[rgba(40,34,23,0.10)] bg-[#FCF9F2] text-[#1D1C19]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left column: Heading, copy, and primary CTAs */}
          <div className="lg:col-span-6 space-y-5">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="space-y-4"
            >
              <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
                06 / Contact
              </p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-[#1D1C19] leading-[1.04]"
                style={{ fontSize: "clamp(2.5rem, 4.5vw, 3.75rem)" }}
              >
                Get in Touch
              </h2>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
              className="max-w-[52ch] text-base md:text-lg leading-relaxed text-[#68645D]"
            >
              Open to software engineering internships, full-stack projects, open-source collaboration, and technical conversations.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: 0.14, ease: EDITORIAL_EASE }}
              className="pt-2 flex flex-wrap items-center gap-3"
            >
              <a
                href="mailto:priyanshuguptanitian9696@gmail.com"
                onClick={() => trackContactClick("email")}
                className="group inline-flex items-center gap-2 rounded-md bg-[#2457E6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200 shadow-sm"
              >
                <Mail
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                Send Email
              </a>
              <a
                href="https://www.linkedin.com/in/priyanshuguptacoder/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("linkedin")}
                className="group inline-flex items-center gap-2 rounded-md border border-[rgba(40,34,23,0.10)] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#1D1C19] hover:border-[#2457E6] hover:text-[#2457E6] active:scale-[0.98] transition-all duration-200"
              >
                <Linkedin
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                LinkedIn
              </a>
              <a
                href="https://github.com/priyanshuguptacoder"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("github")}
                className="group inline-flex items-center gap-2 rounded-md border border-[rgba(40,34,23,0.10)] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#1D1C19] hover:border-[#2457E6] hover:text-[#2457E6] active:scale-[0.98] transition-all duration-200"
              >
                <Github
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                GitHub
              </a>
            </motion.div>
          </div>

          {/* Right column: Warm ivory contact card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 w-full rounded-2xl border border-[rgba(40,34,23,0.10)] bg-[#FFFFFF] p-6 md:p-8 space-y-6 shadow-[0_10px_32px_rgba(40,34,23,0.05)]"
          >
            <div>
              <p className="font-mono text-xs text-[#68645D]">Direct Email</p>
              <a
                href="mailto:priyanshuguptanitian9696@gmail.com"
                onClick={() => trackContactClick("email_copy_link")}
                className="mt-1.5 inline-block font-mono text-sm md:text-[15px] font-medium text-[#1D1C19] hover:text-[#2457E6] underline decoration-[rgba(40,34,23,0.2)] underline-offset-4 hover:decoration-[#2457E6] transition-colors break-all"
              >
                priyanshuguptanitian9696@gmail.com
              </a>
            </div>

            <div className="border-t border-[rgba(40,34,23,0.10)] pt-5">
              <p className="font-mono text-xs text-[#68645D] mb-3.5">
                Competitive Programming Profiles
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {codingProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between rounded-lg border border-[rgba(40,34,23,0.10)] bg-[#FAF9F5] px-4 py-3 font-mono text-xs font-medium text-[#1D1C19] hover:border-[#2457E6]/50 hover:bg-white hover:text-[#2457E6] transition-colors duration-200"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#68645D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2457E6]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
                <a
                  href="https://codolio.com/profile/priyanshuguptacoder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 group inline-flex items-center justify-between rounded-lg border border-[rgba(40,34,23,0.10)] bg-[#FAF9F5] px-4 py-3 font-mono text-xs font-medium text-[#1D1C19] hover:border-[#2457E6]/50 hover:bg-white hover:text-[#2457E6] transition-colors duration-200"
                >
                  <span>Codolio · Unified Coding Profile</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#68645D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2457E6]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
