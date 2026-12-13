export const PORTFOLIO_STATS = {
  total: {
    problemsSolved: 1600,
  },
  leetcode: {
    problemsSolved: 850,
    rating: 1982,
    tier: "Knight",
    topPercentage: "3.50%",
  },
  codeforces: {
    problemsSolved: 500,
    rating: 1510,
    tier: "Specialist",
  },
  codechef: {
    rating: 1687,
    tier: "3 Star",
    stars: "⭐️⭐️⭐️",
  },
  atcoder: {
    rating: 886,
    tier: "Green",
    tierTextColor: "#22c55e",
  },
  consistency: {
    streak: 320,
    activeDays: 325,
  },
  education: {
    cgpa: 8.16,
  }
};

export const STATS_LABELS = {
  totalProblems: `${PORTFOLIO_STATS.total.problemsSolved}+ Problems Solved`,
  leetcodeProblems: `${PORTFOLIO_STATS.leetcode.problemsSolved}+ LeetCode Problems Solved`,
  leetcodeRating: `LeetCode Rating ${PORTFOLIO_STATS.leetcode.rating}+`,
  codeforcesRating: `Codeforces Rating ${PORTFOLIO_STATS.codeforces.rating}+`,
  codechefRating: `CodeChef Rating ${PORTFOLIO_STATS.codechef.rating}+`,
  atcoderRating: `AtCoder Rating ${PORTFOLIO_STATS.atcoder.rating}+`,
  codingStreak: `${PORTFOLIO_STATS.consistency.streak}+ Day Coding Streak`,
};

export const PROFILE_INFO = {
  total: `${PORTFOLIO_STATS.total.problemsSolved}+ solved across platforms`,
  leetcode: `${PORTFOLIO_STATS.leetcode.problemsSolved}+ solved · Rating ${PORTFOLIO_STATS.leetcode.rating} · ${PORTFOLIO_STATS.leetcode.tier}`,
  codeforces: `${PORTFOLIO_STATS.codeforces.problemsSolved}+ solved · Rating ${PORTFOLIO_STATS.codeforces.rating} · ${PORTFOLIO_STATS.codeforces.tier}`,
  codechef: `${PORTFOLIO_STATS.codechef.stars} · Rating ${PORTFOLIO_STATS.codechef.rating}`,
  atcoder: `${PORTFOLIO_STATS.atcoder.tier} Coder · Rating ${PORTFOLIO_STATS.atcoder.rating}`,
};

export const CURRENT_STATS_SUMMARY = [
  `Total: ${PORTFOLIO_STATS.total.problemsSolved}+ problems solved`,
  `LeetCode: ${PORTFOLIO_STATS.leetcode.problemsSolved}+ solved · Rating ${PORTFOLIO_STATS.leetcode.rating} · ${PORTFOLIO_STATS.leetcode.tier}`,
  `Codeforces: ${PORTFOLIO_STATS.codeforces.problemsSolved}+ solved · Rating ${PORTFOLIO_STATS.codeforces.rating} · ${PORTFOLIO_STATS.codeforces.tier}`,
  `CodeChef: ${PORTFOLIO_STATS.codechef.stars} · Rating ${PORTFOLIO_STATS.codechef.rating}`,
  `AtCoder: ${PORTFOLIO_STATS.atcoder.tier} Coder · Rating ${PORTFOLIO_STATS.atcoder.rating}`,
];
