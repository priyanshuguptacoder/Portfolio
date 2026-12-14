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

  const educationHistory = [
    {
      id: "nit-jalandhar",
      period: `2025–${stats.education.graduationYear}`,
      result: `CGPA ${stats.education.cgpa}`,
      institution:
        "Dr. B.R. Ambedkar National Institute of Technology, Jalandhar",
      qualification: "B.Tech in Computer Science & Engineering",
    },
    {
      id: "academic-global-school",
      period: "2023–2025",
      result: "92%",
      institution: "Academic Global School",
      qualification: "Senior Secondary Education (Class XII)",
    },
    {
      id: "sbt-public-school",
      period: "Completed",
      result: "94%",
      institution: "S.B.T. Public School",
      qualification: "Secondary Education (Class X)",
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
              About &amp; Education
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
                I&apos;m Priyanshu Gupta, a second-year Computer Science and Engineering undergraduate at NIT Jalandhar (2025–2029).
              </p>
              <p>
                I focus on full-stack web development, competitive programming, and practical software engineering—building end-to-end applications such as Vingo, PrepMind AI, and a Competitive Programming Tracker with React, Node.js, Express, and MongoDB.
              </p>
              <p>
                Alongside building products, algorithmic problem solving keeps my fundamentals sharp under constraints, with {formatProblemCount(stats.total.problemsSolved)} problems solved and {stats.consistency.activeDays} active coding days recorded. I am currently seeking software engineering internships.
              </p>
            </motion.div>

            <div className="space-y-4">
              <p className="font-mono text-xs font-medium text-[#2457E6]">
                Education
              </p>
              <motion.div
                variants={prefersReducedMotion ? undefined : staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="divide-y divide-[rgba(18,20,23,0.10)] border-t border-b border-[rgba(18,20,23,0.10)]"
              >
                {educationHistory.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={prefersReducedMotion ? undefined : fadeUpItem}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-4 flex flex-wrap items-center gap-x-3 gap-y-1 sm:block sm:space-y-1">
                      <span className="block font-mono text-xs font-medium text-[#2457E6]">
                        {item.period}
                      </span>
                      <span className="block font-mono text-xs font-medium text-[#121417]">
                        {item.result}
                      </span>
                    </div>
                    <div className="sm:col-span-8 space-y-1 min-w-0">
                      <h3 className="font-display text-lg md:text-[19px] font-semibold text-[#121417] leading-snug">
                        {item.institution}
                      </h3>
                      <p className="text-base text-[#525760] leading-relaxed">
                        {item.qualification}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
