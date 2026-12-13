import { PORTFOLIO_STATS } from "@/lib/portfolioStats";

const CredibilityStrip = () => {
  const highlights = [
    {
      label: "Total Problems Solved",
      value: `${PORTFOLIO_STATS.total.problemsSolved}+`,
      note: "Across CP platforms",
    },
    {
      label: "LeetCode",
      value: `${PORTFOLIO_STATS.leetcode.rating}`,
      note: `${PORTFOLIO_STATS.leetcode.tier} · ${PORTFOLIO_STATS.leetcode.problemsSolved}+ solved`,
    },
    {
      label: "Codeforces",
      value: `${PORTFOLIO_STATS.codeforces.rating}`,
      note: `${PORTFOLIO_STATS.codeforces.tier} · ${PORTFOLIO_STATS.codeforces.problemsSolved}+ solved`,
    },
    {
      label: "Coding Consistency",
      value: `${PORTFOLIO_STATS.consistency.streak} Days`,
      note: `${PORTFOLIO_STATS.consistency.activeDays} active days recorded`,
    },
  ];

  return (
    <section
      aria-label="Coding credibility summary"
      className="border-b border-[rgba(18,20,23,0.10)] bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[rgba(18,20,23,0.10)]">
          {highlights.map((item, idx) => (
            <div
              key={item.label}
              className={idx > 0 ? "lg:pl-8" : "lg:pr-6"}
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#525760]">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-2xl md:text-3xl font-bold tabular-nums tracking-tight text-[#121417]">
                {item.value}
              </p>
              <p className="mt-1 font-mono text-xs text-[#525760]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CredibilityStrip;
