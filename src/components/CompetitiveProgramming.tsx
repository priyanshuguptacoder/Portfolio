import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Flame, CalendarCheck2, Trophy, Award, Code2 } from "lucide-react";
import { PORTFOLIO_STATS } from "@/lib/portfolioStats";
import { EDITORIAL_EASE, VIEWPORT_ONCE, staggerContainer, fadeUpItem } from "@/lib/animations";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

const AnimatedCounter = ({ target, suffix = "" }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }
    if (!inView) return;

    const duration = 700;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
};

const CompetitiveProgramming = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="competitive-programming"
      aria-label="Competitive Programming Achievements"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24 space-y-12">
        {/* 01. Section heading and introduction */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[rgba(18,20,23,0.10)]"
        >
          <div className="lg:col-span-7 space-y-2.5">
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
              01 / Algorithmic Problem Solving
            </p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.08]"
              style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
            >
              Competitive Programming
            </h2>
            <p className="max-w-[58ch] text-base md:text-lg text-[#525760] leading-relaxed">
              Algorithmic problem solving and rated contest performance across LeetCode, Codeforces, CodeChef, and AtCoder.
            </p>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <a
              href="https://codolio.com/profile/priyanshuguptacoder"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs text-[#1D1C19] border border-[rgba(40,34,23,0.12)] bg-[#FAF9F5] rounded-lg px-4 py-2.5 hover:border-[#2457E6] hover:text-[#2457E6] transition-colors"
            >
              <span>Codolio · Unified CP Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#68645D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2457E6]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* 02. Overall coding statistics */}
        <motion.div
          aria-label="Overall coding statistics"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="rounded-xl border border-[rgba(18,20,23,0.10)] bg-[#FAF9F5] p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-12 md:gap-0 md:divide-x md:divide-[rgba(18,20,23,0.10)] items-center">
            <div className="md:pr-6 lg:col-span-5 lg:pr-8">
              <div className="flex items-center gap-2 font-mono text-xs text-[#2457E6]">
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Total Problems Solved</span>
              </div>
              <p className="mt-2 font-display text-4xl md:text-5xl font-extrabold tabular-nums tracking-tight text-[#121417]">
                <AnimatedCounter target={PORTFOLIO_STATS.total.problemsSolved} suffix="+" />
              </p>
              <p className="mt-2 text-sm text-[#525760]">
                Data structures, algorithms, and timed contest problems solved across platforms.
              </p>
            </div>

            <div className="md:px-6 lg:col-span-3 lg:px-8">
              <div className="flex items-center gap-2 font-mono text-xs text-[#525760]">
                <Flame className="h-4 w-4 text-[#2457E6]" aria-hidden="true" />
                <span>Coding Streak</span>
              </div>
              <p className="mt-2 font-display text-3xl md:text-4xl font-bold tabular-nums tracking-tight text-[#121417] whitespace-nowrap">
                <AnimatedCounter target={PORTFOLIO_STATS.consistency.streak} suffix=" Days" />
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#525760]">
                {PORTFOLIO_STATS.consistency.streak}-day coding streak
              </p>
            </div>

            <div className="md:pl-6 lg:col-span-4 lg:pl-8">
              <div className="flex items-center gap-2 font-mono text-xs text-[#525760]">
                <CalendarCheck2 className="h-4 w-4 text-[#2457E6]" aria-hidden="true" />
                <span>Active Coding Days</span>
              </div>
              <p className="mt-2 font-display text-3xl md:text-4xl font-bold tabular-nums tracking-tight text-[#121417] whitespace-nowrap">
                <AnimatedCounter target={PORTFOLIO_STATS.consistency.activeDays} suffix=" Days" />
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#525760]">
                Consistent daily practice recorded
              </p>
            </div>
          </div>
        </motion.div>

        {/* 03. Individual platform performance (2x2 grid) */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* LeetCode */}
          <motion.a
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            href="https://leetcode.com/u/invisiblemanfromheart/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.12)] bg-[#FAF9F5] p-6 md:p-7 hover:bg-white hover:border-[#B45309]/50 hover:scale-[1.01] transition-all duration-200"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#B45309]">
                    Contest &amp; DSA Profile
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#121417] group-hover:text-[#2457E6] transition-colors">
                    LeetCode
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-700/25 bg-amber-50 px-3 py-1 font-mono text-xs font-semibold text-amber-900">
                  <Trophy className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                  {PORTFOLIO_STATS.leetcode.tier}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2 pb-5 border-b border-[rgba(18,20,23,0.08)]">
                <div>
                  <span className="font-mono text-xs text-[#525760] block">Rating</span>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-[#121417]">
                    <AnimatedCounter target={PORTFOLIO_STATS.leetcode.rating} />
                  </span>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#525760] block">Problems Solved</span>
                  <span className="font-display text-2xl font-bold tabular-nums text-[#121417]">
                    <AnimatedCounter target={PORTFOLIO_STATS.leetcode.problemsSolved} suffix="+" />
                  </span>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#525760] block">Contest Standing</span>
                  <span className="font-mono text-sm font-semibold text-amber-900">
                    Top {PORTFOLIO_STATS.leetcode.topPercentage}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-xs text-[#525760]">
              <span className="truncate">@invisiblemanfromheart</span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 font-medium text-[#121417] group-hover:text-[#2457E6] transition-colors">
                View Profile
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
          </motion.a>

          {/* Codeforces */}
          <motion.a
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            href="https://codeforces.com/profile/invisiblemanfromheart"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.12)] bg-[#FAF9F5] p-6 md:p-7 hover:bg-white hover:border-[#0369A1]/50 hover:scale-[1.01] transition-all duration-200"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#0369A1]">
                    Competitive Programming Profile
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#121417] group-hover:text-[#2457E6] transition-colors">
                    Codeforces
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-700/25 bg-cyan-50 px-3 py-1 font-mono text-xs font-semibold text-cyan-900">
                  <Award className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
                  {PORTFOLIO_STATS.codeforces.tier}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 pb-5 border-b border-[rgba(18,20,23,0.08)]">
                <div>
                  <span className="font-mono text-xs text-[#525760] block">Rating</span>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-[#121417]">
                    <AnimatedCounter target={PORTFOLIO_STATS.codeforces.rating} />
                  </span>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#525760] block">Problems Solved</span>
                  <span className="font-display text-2xl font-bold tabular-nums text-[#121417]">
                    <AnimatedCounter target={PORTFOLIO_STATS.codeforces.problemsSolved} suffix="+" />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-xs text-[#525760]">
              <span className="truncate">@invisiblemanfromheart</span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 font-medium text-[#121417] group-hover:text-[#2457E6] transition-colors">
                View Profile
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
          </motion.a>

          {/* CodeChef */}
          <motion.a
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            href="https://www.codechef.com/users/invisibleman01"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.12)] bg-[#FAF9F5] p-6 md:p-7 hover:bg-white hover:border-[#6D28D9]/45 hover:scale-[1.01] transition-all duration-200"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#6D28D9]">
                    Rated Contest Division
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#121417] group-hover:text-[#2457E6] transition-colors">
                    CodeChef
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-violet-700/25 bg-violet-50 px-3 py-1 font-mono text-xs font-semibold text-violet-900">
                  {PORTFOLIO_STATS.codechef.tier}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[rgba(18,20,23,0.08)]">
                <div>
                  <span className="font-mono text-xs text-[#525760] block">Rating</span>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-[#121417]">
                    <AnimatedCounter target={PORTFOLIO_STATS.codechef.rating} />
                  </span>
                </div>
                <p className="max-w-[30ch] text-xs md:text-sm text-[#525760] leading-relaxed">
                  Three-star rated competitive programming achievement on CodeChef.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-xs text-[#525760]">
              <span className="truncate">@invisibleman01</span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 font-medium text-[#121417] group-hover:text-[#2457E6] transition-colors">
                View Profile
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
          </motion.a>

          {/* AtCoder */}
          <motion.a
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            href="https://atcoder.jp/users/priyanshu_01"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.12)] bg-[#FAF9F5] p-6 md:p-7 hover:bg-white hover:border-[#15803D]/45 hover:scale-[1.01] transition-all duration-200"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#15803D]">
                    Algorithmic Contests
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#121417] group-hover:text-[#2457E6] transition-colors">
                    AtCoder
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-700/25 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-900">
                  {PORTFOLIO_STATS.atcoder.tier}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[rgba(18,20,23,0.08)]">
                <div>
                  <span className="font-mono text-xs text-[#525760] block">Rating</span>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-[#121417]">
                    <AnimatedCounter target={PORTFOLIO_STATS.atcoder.rating} />
                  </span>
                </div>
                <p className="max-w-[30ch] text-xs md:text-sm text-[#525760] leading-relaxed">
                  Green tier competitor participating in AtCoder rated contests.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-xs text-[#525760]">
              <span className="truncate">@priyanshu_01</span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 font-medium text-[#121417] group-hover:text-[#2457E6] transition-colors">
                View Profile
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
          </motion.a>
        </motion.div>

        {/* 04. Consistency & Problem Solving */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="rounded-xl border border-[rgba(18,20,23,0.10)] bg-[#E8E5DD]/55 p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4 space-y-1.5">
              <h3 className="font-display text-xl font-bold text-[#121417]">
                Consistency &amp; Problem Solving
              </h3>
              <p className="text-sm text-[#525760]">
                Sustained algorithmic practice and recorded contest milestones.
              </p>
            </div>

            <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
              <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-white p-4">
                <dt className="text-[#525760]">Combined Volume</dt>
                <dd className="mt-1.5 text-base font-bold text-[#121417] tabular-nums">
                  {PORTFOLIO_STATS.total.problemsSolved}+ solved
                </dd>
              </div>
              <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-white p-4">
                <dt className="text-[#525760]">Daily Streak</dt>
                <dd className="mt-1.5 text-base font-bold text-[#121417] tabular-nums">
                  {PORTFOLIO_STATS.consistency.streak} days
                </dd>
              </div>
              <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-white p-4">
                <dt className="text-[#525760]">Active Days</dt>
                <dd className="mt-1.5 text-base font-bold text-[#121417] tabular-nums">
                  {PORTFOLIO_STATS.consistency.activeDays} days
                </dd>
              </div>
              <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-white p-4">
                <dt className="text-[#525760]">Highest Contest Tier</dt>
                <dd className="mt-1.5 text-base font-bold text-[#2457E6] tabular-nums">
                  {PORTFOLIO_STATS.leetcode.tier} ({PORTFOLIO_STATS.leetcode.rating})
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;
