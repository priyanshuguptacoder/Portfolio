import {
  PORTFOLIO_STATS,
  formatExactRating,
  formatProblemCount,
  formatProblemCountFormatted,
  formatRatingWithCommas,
  type PortfolioStats,
} from "@/lib/portfolioStats";
import type { Blog } from "./types";

export function createFeaturedBlogs(stats: PortfolioStats): Blog[] {
  const totalFormatted = formatRatingWithCommas(stats.total.problemsSolved);
  const lcRatingComma = formatRatingWithCommas(stats.leetcode.rating);
  const cfRatingComma = formatRatingWithCommas(stats.codeforces.rating);

  return [
  {
    id: "beyond-1600-problems",
    slug: "beyond-1600-problems-competitive-programming-journey",
    title: `Beyond ${totalFormatted} Problems: My Competitive Programming Journey and What I Learned About DSA`,
    subtitle: "From solving individual problems to recognizing patterns, understanding constraints and developing stronger algorithmic thinking.",
    description:
      `What changed as I crossed ${formatProblemCountFormatted(stats.total.problemsSolved)} recorded problem submissions across LeetCode, Codeforces, CodeChef, and AtCoder—moving from random practice to constraint-driven algorithmic thinking.`,
    seoTitle: `Beyond ${totalFormatted} Problems: Competitive Programming Journey & DSA Lessons`,
    metaDescription:
      `Lessons from solving ${formatProblemCountFormatted(stats.total.problemsSolved)} competitive programming problems across LeetCode, Codeforces, CodeChef, and AtCoder—pattern recognition, constraint analysis, and deliberate review.`,
    category: "Competitive Programming",
    tags: ["DSA", "Competitive Programming", "Problem Solving", "C++", "Algorithms"],
    date: "2026-12-14",
    readTime: "9 min read",
    coverImage: "/blog/beyond-1600-problems.png",
    coverAlt: `Beyond ${totalFormatted} Problems Solved — Competitive Programming cover visual`,
    featured: "primary",
    archive: false,
    metricBadge: `${formatProblemCount(stats.total.problemsSolved)} Solved · ${stats.consistency.streak}-Day Streak`,
    relatedSlugs: [
      "from-leetcode-practice-to-knight-1982",
      "codeforces-specialist-1510-contest-strategy",
      "problem-review-loop-reusable-dsa-knowledge",
    ],
    content: `
Crossing ${formatProblemCount(stats.total.problemsSolved)} recorded problems across LeetCode (${formatProblemCount(stats.leetcode.problemsSolved)}), Codeforces (${formatProblemCount(stats.codeforces.problemsSolved)}), CodeChef, and AtCoder did not happen from a single breakthrough week. It came from showing up consistently—building a ${stats.consistency.streak}-day coding streak and ${stats.consistency.activeDays} active coding days—and gradually changing how I approach unfamiliar problems.

The biggest misconception beginners have about Data Structures and Algorithms is treating volume as the goal. Solving hundreds of problems randomly builds familiarity with syntax, not reliability under pressure. What actually improves problem solving is building a disciplined process from reading constraints to reviewing wrong attempts.

## Moving Beyond Random Problem Solving

Early on, it is tempting to open a platform, pick whatever problem looks approachable, and count accepted submissions. The trouble with random practice is that two weeks later, a slight twist on the same core idea still feels brand new.

Consistent practice becomes productive when each session targets a specific gap:

- **Topic blocks before mixed sets:** Spending focused sessions on one area (such as monotonic stacks, binary search on the answer, or tree DP) reveals the shared invariant behind problems that look unrelated on the surface.
- **Mixed sets after topic familiarity:** Once a technique is understood, mixed or contest sets force you to identify *which* tool fits without seeing a topic tag first.
- **Recorded numbers as a snapshot, not a trophy:** Having ${formatProblemCount(stats.total.problemsSolved)} total recorded submissions across platforms reflects sustained repetition across overlapping topics—what matters is how cleanly I can reason through a problem I have never seen before.

## Reading Constraints Before Writing Code

One of the highest-leverage habits in competitive programming is reading the input bounds before sketching an algorithm. Constraints do not just set upper limits; they eliminate invalid ideas immediately.

| Constraint Size | Typical Target Complexity | Common Algorithmic Families |
|---|---|---|
| \`n <= 20\` | \`O(2^n)\` or \`O(n * 2^n)\` | Bitmask DP, backtracking, meet-in-the-middle |
| \`n <= 500\` | \`O(n^3)\` | Floyd-Warshall, interval DP, cubic matrix passes |
| \`n <= 5,000\` | \`O(n^2)\` | Quadratic DP, pairwise checks, nested scans |
| \`n <= 200,000\` | \`O(n log n)\` or \`O(n)\` | Sorting, two pointers, binary search, segment trees, greedy |
| \`n <= 10^9\` or \`10^18\` | \`O(log n)\` or \`O(1)\` | Math, binary search on answer, matrix exponentiation |

Whenever I skipped constraint analysis and jumped straight into coding, I wasted time optimizing the wrong approach or missed an obvious simplification. Reading constraints first narrows the search space before a single line of C++ is written.

## Reusable Algorithmic Patterns

Across arrays, strings, trees, graphs, and dynamic programming, most problems collapse into a relatively small set of reusable templates:

### Arrays, Strings, and Two Pointers
Sliding windows and two pointers work whenever a condition behaves monotonically as a window expands or shrinks. Prefix sums combined with hash maps turn subarray-sum queries into \`O(1)\` lookups.

### Binary Search and Greedy Algorithms
Binary search is rarely limited to sorted arrays. Recognizing when a feasibility predicate \`check(x)\` is monotonic—where everything above or below a threshold succeeds—turns optimization problems into clean \`O(log(range) * cost(check))\` solutions. Greedy choices, meanwhile, always require verifying *why* picking the local optimum never blocks a globally better answer.

### Trees and Graphs
Most graph and tree tasks reduce to choosing the right traversal order: BFS for unweighted shortest paths, DFS with state or post-order aggregation for subtree properties, Dijkstra for non-negative weighted edges, and Disjoint Set Union (Union-Find) for dynamic connectivity.

### Dynamic Programming
Every DP formulation becomes clearer when written explicitly around three questions:
1. What is the **state** (the minimal information needed to continue from step \`i\`)?
2. What is the **transition** between smaller subproblems and the current state?
3. What are the **base cases** and evaluation order?

## Reviewing Wrong Approaches and Editorials

Accepted submissions teach far less than wrong ones. Whenever a solution hits Time Limit Exceeded (TLE) or Wrong Answer (WA), there is a concrete gap in either complexity reasoning or edge-case handling.

Instead of immediately reading an editorial and copying the trick, a better loop is:
1. **Diagnose why my attempt failed:** Was it an integer overflow, an off-by-one boundary, an \`O(n^2)\` bottleneck inside a loop, or a greedy assumption without proof?
2. **Read only the hint or state definition first:** Give yourself another chance to derive the rest.
3. **Revisit difficult problems later:** A problem solved only after reading the editorial is not mastered yet. Returning to it days or weeks later—without hints—tests whether the pattern actually stuck.

## Quality vs. Quantity Across LeetCode and Codeforces

Practicing on both LeetCode and Codeforces built complementary instincts:

- **LeetCode** strengthens structured DSA implementation—clean edge-case handling across trees, linked lists, sliding windows, and standard DP templates.
- **Codeforces** forces faster reading, constructive math thinking, greedy proofs, and debugging without step-by-step sample explanations on every failure.

Quality means writing clean, bug-resistant code, verifying time and space complexity upfront, and revisiting what broke. Quantity simply gives you enough reps for those habits to become automatic.
`.trim(),
  },
  {
    id: "leetcode-knight-1982",
    slug: "from-leetcode-practice-to-knight-1982",
    title: `From LeetCode Practice to ${stats.leetcode.tier}: Lessons Behind a ${lcRatingComma} Rating`,
    subtitle: "My approach to contest preparation, problem selection, upsolving and developing stronger algorithmic problem-solving skills.",
    description:
      `What reaching a ${lcRatingComma} LeetCode rating (${stats.leetcode.tier}) with ${formatProblemCount(stats.leetcode.problemsSolved)} solved problems taught me about contest pacing, problem selection, debugging, and disciplined upsolving.`,
    seoTitle: `From LeetCode Practice to ${stats.leetcode.tier} (${lcRatingComma} Rating) | Priyanshu Gupta`,
    metaDescription:
      `How deliberate problem selection, contest time allocation, and systematic upsolving support reaching LeetCode ${stats.leetcode.tier} (${lcRatingComma} rating) across ${formatProblemCount(stats.leetcode.problemsSolved)} solved problems.`,
    category: "LeetCode",
    tags: ["LeetCode", stats.leetcode.tier, "DSA", "Contest Preparation", "Problem Solving"],
    date: "2026-12-14",
    readTime: "7 min read",
    coverImage: "/blog/leetcode-knight-1982.png",
    coverAlt: `LeetCode ${stats.leetcode.tier} ${lcRatingComma} Rating editorial cover`,
    featured: "supporting",
    archive: false,
    metricBadge: `Rating ${formatExactRating(stats.leetcode.rating)} · ${stats.leetcode.tier}`,
    relatedSlugs: [
      "beyond-1600-problems-competitive-programming-journey",
      "codeforces-specialist-1510-contest-strategy",
      "problem-review-loop-reusable-dsa-knowledge",
    ],
    content: `
Holding a **${stats.leetcode.tier}** badge at a **${formatExactRating(stats.leetcode.rating)}** rating with **${formatProblemCount(stats.leetcode.problemsSolved)}** solved problems on LeetCode reflects one core shift in how I practiced: treating timed contests and post-contest upsolving as the real feedback loop, rather than endlessly grinding tagged easy/medium questions.

## What the ${stats.leetcode.tier} Rank Represents

On LeetCode, the ${stats.leetcode.tier} tier sits in the top few percent of active contest participants (currently recorded as Top ${stats.leetcode.topPercentage} in my portfolio snapshot). Reaching and holding that level is less about memorizing obscure algorithms and more about **consistency under a 90-minute clock**:

- Solving Q1 and Q2 cleanly without careless penalty submissions.
- Recognizing the core pattern in Q3 quickly enough to leave real debugging margin.
- Having enough algorithmic breadth to make genuine progress on Q4—or cleanly implement it when the state/invariant clicks.

## Contest Time Allocation and Avoiding Tunnel Vision

A 90-minute weekly or biweekly contest rewards disciplined time budgeting:

1. **Q1 & Q2 (Target: first 15–20 minutes):** Read carefully, verify edge cases (empty inputs, single elements, \`0\`, negative values, integer overflow using \`long long\`), and avoid rushing into a 5-minute Wrong Answer penalty.
2. **Q3 (Target: 20–30 minutes):** Most Q3 problems test a standard medium-hard combination—binary search with greedy validation, graph BFS/Dijkstra with modified state, monotonic stack/deque, or 2D DP.
3. **Avoid excessive time on one stuck approach:** If an approach is generating messy special cases after 15 minutes, step back. Re-reading the constraints often reveals a simpler representation.

## Why Upsolving Matters More Than Contest Score

The biggest source of improvement happens in the hour *after* a contest ends—or the next day when the solution is still fresh:

- **Finish the problem you almost solved:** If you missed Q3 or Q4 because of one edge case or a TLE, fixing your own code teaches far more than jumping straight to an unfamiliar solution.
- **Compare alternative approaches:** Even on accepted problems, reading cleaner editorial code shows how a 60-line simulation could have been a 20-line prefix sum or two-pointer invariant.
- **Log the failure reason:** Was it a pattern you did not recognize, a slow implementation, or a missed constraint? Writing down the exact breakdown prevents repeating it.

## Core Patterns That Show Up Repeatedly

Across ${formatProblemCount(stats.leetcode.problemsSolved)} solved problems, a handful of ideas cover a large share of contest Q3 and Q4 tasks:

\`\`\`cpp
// Example pattern: Binary search on feasibility predicate
long long lo = minPossible, hi = maxPossible, ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (canAchieve(mid)) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
\`\`\`

Beyond binary search on the answer, sliding windows with frequency maps, shortest paths on state graphs, interval sorting/sweeps, and tree DP cover a large fraction of timed contest problems.

## Understanding the Limitations of Rating

A contest rating is a useful signal for timed problem solving, not a complete measure of software engineering. Rating rewards speed on self-contained 100-line problems; real engineering rewards system architecture, clean abstractions, debugging distributed state, and readability over months. Keeping both in perspective ensures LeetCode strengthens algorithmic rigor without mistaking contest speed for full-stack craft.
`.trim(),
  },
  {
    id: "codeforces-specialist-1510",
    slug: "codeforces-specialist-1510-contest-strategy",
    title: `Codeforces ${stats.codeforces.tier} at ${cfRatingComma}: Learning to Think Under Contest Pressure`,
    subtitle: "Understanding contest strategy, implementation speed, debugging and problem-solving habits required for competitive programming.",
    description:
      `Lessons from reaching Codeforces ${stats.codeforces.tier} (${cfRatingComma} rating) with ${formatProblemCount(stats.codeforces.problemsSolved)} solved problems—handling Div. 2/Div. 3 pacing, constructive proofs, and fast debugging.`,
    seoTitle: `Codeforces ${stats.codeforces.tier} at ${cfRatingComma}: Contest Strategy & C++ Habits`,
    metaDescription:
      `How Codeforces ${stats.codeforces.tier} (${cfRatingComma} rating, ${formatProblemCount(stats.codeforces.problemsSolved)} solved) develops constructive reasoning, constraint checking, debugging discipline, and implementation speed.`,
    category: "Codeforces",
    tags: ["Codeforces", stats.codeforces.tier, "C++", "Contest Strategy"],
    date: "2026-12-14",
    readTime: "8 min read",
    coverImage: "/blog/codeforces-specialist-1510.png",
    coverAlt: `Codeforces ${stats.codeforces.tier} ${cfRatingComma} Rating editorial cover`,
    featured: "supporting",
    archive: false,
    metricBadge: `Rating ${formatExactRating(stats.codeforces.rating)} · ${stats.codeforces.tier}`,
    relatedSlugs: [
      "beyond-1600-problems-competitive-programming-journey",
      "from-leetcode-practice-to-knight-1982",
      "leetcode-vs-codeforces-problem-solving-skills",
    ],
    content: `
Codeforces rewards a different set of instincts than interview-style DSA platforms. Reaching **${stats.codeforces.tier}** with a **${formatExactRating(stats.codeforces.rating)}** rating and **${formatProblemCount(stats.codeforces.problemsSolved)}** solved problems taught me how to think clearly when a problem has no obvious data-structure template attached to it.

## Codeforces Contest Structure and Pacing

In typical Div. 2 or Div. 3 rounds, the time clock and penalty rules punish two mistakes equally: moving too slowly on early problems and submitting half-verified guesses.

- **Early problems (A and B):** The goal is accuracy *and* speed. Reading every constraint carefully (including 1-based vs 0-based indexing and multi-test-case variable resets) saves more rating than typing fast and debugging a penalty later.
- **Middle problems (C and D):** This is where constructive algorithms, greedy observations, parity arguments, and prefix/suffix invariants dominate. Coding before proving the observation on small hand-crafted cases usually leads to wasted submissions.

## Greedy and Constructive Thinking

Unlike standard LeetCode problems where you often recognize "this is a Tree DP" or "this is a Trie," Codeforces problems frequently ask you to construct an array, transform a string under specific operations, or prove when a game/process terminates.

Useful habits for constructive and greedy problems:
1. **Test small cases by hand (\`n = 1, 2, 3, 4\`):** Look for invariants—quantities that never change (like total parity, GCD, or relative ordering) or always move monotonically.
2. **Check extreme boundaries:** What happens when all elements are equal, sorted in reverse, or include zeros?
3. **Prove before coding:** If you cannot explain *why* a greedy choice cannot hurt an optimal solution, pause and try to build a counterexample against your own idea first.

## Implementation Speed and Bug-Resistant C++

Under contest pressure, concise, predictable C++ reduces debugging time dramatically:

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

void solve() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // Reset per-test state strictly inside solve()
}
\`\`\`

Using \`long long\` by default for sums/products, avoiding global arrays that leak state across test cases, and writing small sanity checks for edge cases eliminates an entire category of avoidable Wrong Answers.

## Debugging and Upsolving After the Round

When a solution fails on pretest 2 or system tests:
- Generate small random inputs or edge cases locally instead of staring blindly at code.
- Print intermediate states on small examples to verify where your assumption diverged from reality.
- During upsolving, read the editorial to understand the *observation* that unlocked the problem—not just the final code—and re-implement it cleanly yourself.

## Balancing Codeforces and LeetCode

Codeforces sharpens mathematical intuition, greedy proofs, and calm debugging under time pressure. LeetCode builds mastery of structured data structures and interview-ready patterns. Alternating between both—${formatProblemCount(stats.codeforces.problemsSolved)} problems on Codeforces alongside ${formatProblemCount(stats.leetcode.problemsSolved)} on LeetCode—has made my overall problem solving far more adaptable than relying on either platform alone.
`.trim(),
  },
  ];
}

export const featuredBlogs: Blog[] = createFeaturedBlogs(PORTFOLIO_STATS);
