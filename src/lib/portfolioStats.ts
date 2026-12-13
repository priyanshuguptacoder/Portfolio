export interface TotalStats {
  readonly problemsSolved: number;
}

export interface LeetCodeStats {
  readonly handle: string;
  readonly problemsSolved: number;
  readonly rating: number;
  readonly tier: string;
  readonly topPercentage: string;
}

export interface CodeforcesStats {
  readonly handle: string;
  readonly problemsSolved: number;
  readonly rating: number;
  readonly tier: string;
}

export interface CodeChefStats {
  readonly handle: string;
  readonly rating: number;
  readonly starCount: number;
}

export interface AtCoderStats {
  readonly handle: string;
  readonly rating: number;
  readonly tier: string;
}

export interface ConsistencyStats {
  readonly streak: number;
  readonly activeDays: number;
  readonly asOf: string;
}

export interface EducationStats {
  readonly cgpa: number;
  readonly graduationYear: number;
}

export interface PortfolioStats {
  readonly total: TotalStats;
  readonly leetcode: LeetCodeStats;
  readonly codeforces: CodeforcesStats;
  readonly codechef: CodeChefStats;
  readonly atcoder: AtCoderStats;
  readonly consistency: ConsistencyStats;
  readonly education: EducationStats;
}

export interface ProfileLinks {
  readonly github: string;
  readonly linkedin: string;
  readonly leetcode: string;
  readonly codeforces: string;
  readonly codechef: string;
  readonly atcoder: string;
  readonly codolio: string;
}

/**
 * Single source of truth for all recorded competitive programming statistics,
 * consistency metrics, and academic snapshots.
 * Update a value here and every UI section, badge, blog metric, and meta tag updates automatically.
 */
export const PORTFOLIO_STATS = {
  total: {
    problemsSolved: 1600,
  },
  leetcode: {
    handle: "invisiblemanfromheart",
    problemsSolved: 850,
    rating: 1982,
    tier: "Knight",
    topPercentage: "3.50%",
  },
  codeforces: {
    handle: "invisiblemanfromheart",
    problemsSolved: 500,
    rating: 1510,
    tier: "Specialist",
  },
  codechef: {
    handle: "invisibleman01",
    rating: 1687,
    starCount: 3,
  },
  atcoder: {
    handle: "priyanshu_01",
    rating: 886,
    tier: "Green",
  },
  consistency: {
    streak: 320,
    activeDays: 325,
    asOf: "December 2026",
  },
  education: {
    cgpa: 8.16,
    graduationYear: 2029,
  },
} as const satisfies PortfolioStats;

/**
 * Centralized external profile URLs.
 * Update any URL here to propagate across Hero, Competitive Programming, Contact, and SEO.
 */
export const PROFILE_LINKS = {
  github: "https://github.com/priyanshuguptacoder",
  linkedin: "https://www.linkedin.com/in/priyanshuguptacoder/",
  leetcode: "https://leetcode.com/u/invisiblemanfromheart/",
  codeforces: "https://codeforces.com/profile/invisiblemanfromheart",
  codechef: "https://www.codechef.com/users/invisibleman01",
  atcoder: "https://atcoder.jp/users/priyanshu_01",
  codolio: "https://codolio.com/profile/priyanshuguptacoder",
} as const satisfies ProfileLinks;

// ── Formatting Helpers ────────────────────────────────────────────────────────

export function formatProblemCount(count: number): string {
  return `${count}+`;
}

export function formatProblemCountFormatted(count: number): string {
  return `${count.toLocaleString("en-US")}+`;
}

export function formatExactRating(rating: number): string {
  return String(rating);
}

export function formatRatingWithCommas(rating: number): string {
  return rating.toLocaleString("en-US");
}

export function formatCodeChefTier(starCount: number): string {
  return `${starCount} Star`;
}

export function formatCodeChefStars(starCount: number): string {
  return "⭐️".repeat(Math.max(0, starCount));
}

export function formatStreakDays(days: number): string {
  return `${days} days`;
}

// ── Derived Representations ───────────────────────────────────────────────────

export function createDerivedStats(stats: PortfolioStats) {
  const codechefTier = formatCodeChefTier(stats.codechef.starCount);
  const codechefStars = formatCodeChefStars(stats.codechef.starCount);

  return {
    labels: {
      totalProblems: `${formatProblemCount(stats.total.problemsSolved)} Problems Solved`,
      leetcodeProblems: `${formatProblemCount(stats.leetcode.problemsSolved)} LeetCode Problems Solved`,
      leetcodeRating: `LeetCode Rating ${formatExactRating(stats.leetcode.rating)}`,
      codeforcesRating: `Codeforces Rating ${formatExactRating(stats.codeforces.rating)}`,
      codechefRating: `CodeChef Rating ${formatExactRating(stats.codechef.rating)}`,
      atcoderRating: `AtCoder Rating ${formatExactRating(stats.atcoder.rating)}`,
      codingStreak: `${stats.consistency.streak}-day coding streak`,
    },
    profileInfo: {
      total: `${formatProblemCount(stats.total.problemsSolved)} solved across platforms`,
      leetcode: `${formatProblemCount(stats.leetcode.problemsSolved)} solved · Rating ${formatExactRating(stats.leetcode.rating)} · ${stats.leetcode.tier}`,
      codeforces: `${formatProblemCount(stats.codeforces.problemsSolved)} solved · Rating ${formatExactRating(stats.codeforces.rating)} · ${stats.codeforces.tier}`,
      codechef: `${codechefStars} · Rating ${formatExactRating(stats.codechef.rating)}`,
      atcoder: `${stats.atcoder.tier} Coder · Rating ${formatExactRating(stats.atcoder.rating)}`,
    },
    summary: [
      `Total: ${formatProblemCount(stats.total.problemsSolved)} problems solved`,
      `LeetCode: ${formatProblemCount(stats.leetcode.problemsSolved)} solved · Rating ${formatExactRating(stats.leetcode.rating)} · ${stats.leetcode.tier}`,
      `Codeforces: ${formatProblemCount(stats.codeforces.problemsSolved)} solved · Rating ${formatExactRating(stats.codeforces.rating)} · ${stats.codeforces.tier}`,
      `CodeChef: ${codechefTier} · Rating ${formatExactRating(stats.codechef.rating)}`,
      `AtCoder: ${stats.atcoder.tier} Coder · Rating ${formatExactRating(stats.atcoder.rating)}`,
    ],
  };
}

const defaultDerived = createDerivedStats(PORTFOLIO_STATS);

export const STATS_LABELS = defaultDerived.labels;
export const PROFILE_INFO = defaultDerived.profileInfo;
export const CURRENT_STATS_SUMMARY = defaultDerived.summary;
