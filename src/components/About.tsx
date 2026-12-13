import { PORTFOLIO_STATS } from "@/lib/portfolioStats";

const milestones = [
  {
    label: "Education",
    title: "B.Tech in Computer Science & Engineering",
    detail: "NIT Jalandhar · Core CS coursework in DSA, Operating Systems, DBMS, and System Design.",
  },
  {
    label: "Full-Stack Engineering",
    title: "Building End-to-End Web Applications",
    detail: "Developing applications with React, TypeScript, Node.js, Express, MongoDB, WebSockets, and payment integrations.",
  },
  {
    label: "Competitive Programming",
    title: `${PORTFOLIO_STATS.total.problemsSolved}+ Algorithmic Problems Solved`,
    detail: `Consistent contest practice across LeetCode (${PORTFOLIO_STATS.leetcode.tier}), Codeforces (${PORTFOLIO_STATS.codeforces.tier}), CodeChef, and AtCoder.`,
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              03 / Background
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#121417]"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)" }}
            >
              About &amp; Engineering Journey
            </h2>
            <p className="font-mono text-xs text-[#525760]">
              NIT Jalandhar · B.Tech CSE
            </p>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 max-w-[68ch] text-base leading-relaxed text-[#525760]">
              <p className="text-[#121417] text-lg font-medium leading-relaxed">
                I am a Computer Science undergraduate at NIT Jalandhar focused on full-stack web development, algorithmic problem solving, and practical software engineering.
              </p>
              <p>
                I learn best by building complete applications—designing backend REST APIs, structuring MongoDB schemas, integrating real-time Socket.IO events or Razorpay workflows, and connecting them to clean frontend interfaces.
              </p>
              <p>
                Alongside product engineering, competitive programming keeps my problem-solving sharp under constraints, with {PORTFOLIO_STATS.total.problemsSolved}+ problems solved and {PORTFOLIO_STATS.consistency.activeDays} active coding days recorded.
              </p>
            </div>

            <div className="divide-y divide-[rgba(18,20,23,0.10)] border-t border-b border-[rgba(18,20,23,0.10)]">
              {milestones.map((item) => (
                <div
                  key={item.title}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-4 font-mono text-xs font-medium text-[#1D4ED8]">
                    {item.label}
                  </span>
                  <div className="sm:col-span-8 space-y-1">
                    <h3 className="font-display text-base font-semibold text-[#121417]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#525760] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
