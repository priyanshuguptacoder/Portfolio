import { motion, useReducedMotion } from "framer-motion";
import {
  PORTFOLIO_STATS,
  formatProblemCount,
  type PortfolioStats,
} from "@/lib/portfolioStats";
import { EDITORIAL_EASE, VIEWPORT_ONCE, staggerContainer, fadeUpItem } from "@/lib/animations";

interface AboutProps {
  stats?: PortfolioStats;
}

const About = ({ stats = PORTFOLIO_STATS }: AboutProps) => {
  const prefersReducedMotion = useReducedMotion();

  const milestones = [
    {
      label: "Education",
      title: "B.Tech in Computer Science & Engineering",
      detail: `NIT Jalandhar (CGPA ${stats.education.cgpa}) · Core CS coursework in Data Structures & Algorithms, Operating Systems, DBMS, and Computer Networks.`,
    },
    {
      label: "Full-Stack Engineering",
      title: "Building End-to-End Web Applications",
      detail:
        "Shipping full-stack systems with React, TypeScript, Node.js, Express, MongoDB, Socket.IO, and payment workflows.",
    },
    {
      label: "Competitive Programming",
      title: `${formatProblemCount(stats.total.problemsSolved)} Algorithmic Problems Solved`,
      detail: `Consistent contest practice across LeetCode (${stats.leetcode.tier}), Codeforces (${stats.codeforces.tier}), CodeChef, and AtCoder.`,
    },
  ];

  return (
    <section
      id="about"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 space-y-3"
          >
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
              03 / Background
            </p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.08]"
              style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
            >
              About &amp; Engineering Journey
            </h2>
            <p className="font-mono text-xs text-[#525760]">
              NIT Jalandhar · B.Tech CSE
            </p>
          </motion.div>

          <div className="lg:col-span-8 space-y-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="space-y-4 max-w-[66ch] text-base md:text-[17px] leading-relaxed text-[#525760]"
            >
              <p className="text-[#121417] text-lg md:text-xl font-medium leading-relaxed">
                I am a Computer Science undergraduate at NIT Jalandhar focused on full-stack web development, algorithmic problem solving, and practical software engineering.
              </p>
              <p>
                I learn best by building complete applications—designing backend REST APIs, structuring MongoDB schemas, integrating real-time Socket.IO events or payment workflows, and connecting them to responsive frontend interfaces.
              </p>
              <p>
                Alongside product engineering, competitive programming keeps my problem-solving sharp under constraints, with {formatProblemCount(stats.total.problemsSolved)} problems solved and {stats.consistency.activeDays} active coding days recorded.
              </p>
            </motion.div>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="divide-y divide-[rgba(18,20,23,0.10)] border-t border-b border-[rgba(18,20,23,0.10)]"
            >
              {milestones.map((item) => (
                <motion.div
                  key={item.title}
                  variants={prefersReducedMotion ? undefined : fadeUpItem}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-4 font-mono text-xs font-medium text-[#2457E6]">
                    {item.label}
                  </span>
                  <div className="sm:col-span-8 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#121417]">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#525760] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
