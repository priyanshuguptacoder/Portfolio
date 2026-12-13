import {
  PORTFOLIO_STATS,
  formatExactRating,
  formatProblemCount,
  type PortfolioStats,
} from "@/lib/portfolioStats";
import type { Blog } from "./types";

export function createEngineeringBlogs(stats: PortfolioStats): Blog[] {
  return [
  {
    id: "building-cp-tracker",
    slug: "building-competitive-programming-tracker-streaks-revision-analytics",
    title: "Building My Competitive Programming Tracker: Streaks, Revision and Analytics",
    subtitle: "How I architected a full-stack LeetCode & Codeforces tracker with platform-aware IDs, SM-2 revision scheduling, and streak computation.",
    description:
      "Inside the architecture of my Competitive Programming Analytics Platform—Mongoose schema invariants, SM-2 spaced repetition, soft-delete safety, and platform-aware streak calculations.",
    seoTitle: "Building a Competitive Programming Tracker with Streaks & SM-2 Revision",
    metaDescription:
      "Engineering case study of my full-stack LeetCode and Codeforces tracker covering Mongoose schemas, platform-aware IDs, streak calculation, and spaced repetition.",
    category: "Engineering Projects",
    tags: ["MongoDB", "Express", "Node.js", "React", "Analytics"],
    date: "2026-12-14",
    readTime: "8 min read",
    coverImage: "/blog/cptracker-cover.jpg",
    coverAlt: "Competitive Programming Tracker dashboard screenshot",
    featured: false,
    archive: false,
    metricBadge: "Engineering Case Study · Vercel + Render",
    relatedSlugs: [
      "problem-review-loop-reusable-dsa-knowledge",
      "vingo-real-time-order-tracking-food-delivery-architecture",
      "beyond-1600-problems-competitive-programming-journey",
    ],
    content: `
Most problem trackers answer a single shallow question: *how many problems have I solved?* When I started building my [Competitive Programming Tracker](https://github.com/priyanshuguptacoder/LeetCode-Tracker) (live at [competativeprogrammingtrackerpriyanshu.vercel.app](https://competativeprogrammingtrackerpriyanshu.vercel.app/)), I wanted to answer a harder engineering and learning question: **am I retaining patterns and maintaining consistency, or just grinding randomly?**

## Platform-Aware Problem IDs and Day Boundaries

Tracking both LeetCode and Codeforces in one MongoDB collection immediately introduces schema friction:
- LeetCode problems use numeric identifiers (such as \`#2235\`) and track completion via \`solvedDate\`.
- Codeforces problems use alphanumeric contest-plus-index identifiers (such as \`1772A\`) and expose submission timestamps like \`lastSubmittedAt\`.

Instead of parsing IDs out of problem titles—which breaks whenever titles change or collide—the \`Problem\` Mongoose schema stores \`uniqueId\` explicitly with a unique index alongside \`platform\` and \`providerTitle\`. A \`pre('validate')\` hook enforces two invariants before any document saves:
1. Legacy \`id\` mirrors \`uniqueId\` consistently.
2. Whenever \`solved === true\`, \`solvedDate\` is guaranteed to be a valid \`Date\` (falling back to \`lastSubmittedAt\` or \`submittedAt\`), preventing null-date bugs from corrupting streak queries.

## Streak Engine and Active-Day Calculation

Fake streaks happen when stale or undated seed entries get counted as consecutive daily activity. To keep streak metrics honest:

- Streak and active-day calculations operate strictly on verified dated activity (\`solvedDate\` for LeetCode, \`lastSubmittedAt\` for Codeforces).
- Current streak, max streak, and total active days are computed independently per platform as well as globally, surfaced in \`StreakDashboard.js\` via \`/api/analytics/streak\`.
- Monthly planner metrics compute current solving pace per day versus the required pace per day to reach a monthly target.

## SM-2 Spaced Repetition and Revision Intelligence

Solving a problem once after reading hints is rarely enough. Inside \`backend/models/Problem.js\`, each problem stores revision intelligence fields:

- \`solveTime\`, \`hintsUsed\`, \`wrongAttempts\`, and \`mistakeType\` (constrained to an enum including \`pattern_not_recognized\`, \`logic_error\`, \`edge_case_missed\`, \`optimization_issue\`, \`forgot_approach\`, and \`slow_execution\`).
- **SM-2 spaced repetition state:** \`easeFactor\` (default \`2.5\`), \`interval\`, \`nextRevisionDate\`, and \`revisionPriority\`, plus \`failureLoopFlagged\` when a problem reaches repeated failed revisions.
- **Soft-delete user intent lock:** \`isDeleted\` and \`deletedAt\` paired with Mongoose \`pre(/^find/)\` and \`pre('countDocuments')\` middleware so deleted records are excluded automatically without losing auditability.

## Indexes and Query Performance

To keep difficulty, pattern, platform, and revision-queue filters responsive as problem counts grow past 1,300+ records, the schema defines targeted indexes on \`{ platform: 1, solved: 1 }\`, \`{ solvedDate: -1 }\`, \`{ nextRevisionAt: 1 }\`, \`{ topics: 1 }\`, and \`{ uniqueId: 1 }\`.

Building this tracker taught me how much cleaner frontend analytics become when data invariants and spaced-repetition state live cleanly in the database model rather than being patched together in UI state.
`.trim(),
  },
  {
    id: "vingo-real-time-order-tracking",
    slug: "vingo-real-time-order-tracking-food-delivery-architecture",
    title: "Vingo: Engineering Real-Time Order Tracking for a Food Delivery Platform",
    subtitle: "Designing multi-role REST APIs, Socket.IO presence and live location updates, Razorpay payments, and Cloudinary media storage.",
    description:
      "A technical breakdown of Vingo—covering Socket.IO JWT middleware, GeoJSON delivery coordinates, Redux Toolkit client state, Razorpay checkout, and Express API structure.",
    seoTitle: "Vingo: Real-Time Order Tracking Architecture with Socket.IO & MERN",
    metaDescription:
      "How Vingo handles real-time food delivery order tracking using Socket.IO JWT authentication, GeoJSON coordinates, Redux Toolkit, Razorpay, and Cloudinary.",
    category: "Engineering Projects",
    tags: ["Socket.IO", "Node.js", "React", "MongoDB", "Razorpay"],
    date: "2026-12-14",
    readTime: "7 min read",
    coverImage: "/blog/vingo-cover.jpg",
    coverAlt: "Vingo Food Delivery live application screenshot",
    featured: false,
    archive: false,
    metricBadge: "Engineering Case Study · MERN + Socket.IO",
    relatedSlugs: [
      "building-prepmind-ai-study-workflows-gemini-stripe",
      "building-competitive-programming-tracker-streaks-revision-analytics",
      "scalable-backend-nodejs-mongodb",
    ],
    content: `
[Vingo](https://github.com/priyanshuguptacoder/Vingo-Food-Delivery-App) (live at [vingo-food-delivery-app-1.onrender.com](https://vingo-food-delivery-app-1.onrender.com/)) is a full-stack food delivery platform supporting three distinct workflows: **Customers** discovering restaurants and placing orders, **Restaurants** managing items and order preparation, and **Delivery** tracking and OTP verification.

## Backend Modular Architecture

The Express backend (\`backend/index.js\`) attaches a \`http.createServer(app)\` instance to a \`Socket.IO\` server configured with credentialed CORS, then mounts five clear domain routers:

- \`/api/auth\` — Registration, login, and password/OTP flows (with \`nodemailer\` email delivery).
- \`/api/user\` — User profile, role context, and location state.
- \`/api/shop\` — Restaurant storefronts and discovery.
- \`/api/item\` — Menu items with \`multer\` + Cloudinary image storage.
- \`/api/order\` — Order creation, status transitions, and Razorpay checkout verification.

Separating Mongoose models into \`User\`, \`Shop\`, \`Item\`, \`Order\`, and \`DeliveryAssignment\` keeps multi-role permissions and relational references explicit.

## Socket.IO Authentication and Live Location Sync

Real-time delivery tracking breaks down quickly if unauthenticated sockets can impersonate another user or emit arbitrary coordinates. Inside \`backend/socket.js\`:

1. **Cookie-based JWT handshake middleware:** \`io.use(...)\` parses the HTTP cookie header, verifies the \`token\` with \`JWT_SECRET\`, and binds the authenticated \`socket.userId\` onto the socket instance.
2. **Presence registration (\`identity\`):** When a client connects, \`User.findByIdAndUpdate\` stores the active \`socketId\` and \`isOnline: true\`, prioritizing the JWT-verified \`socket.userId\` to prevent spoofing.
3. **GeoJSON coordinate updates (\`updateLocation\`):** Authenticated delivery partners emit \`{ latitude, longitude }\`, which persists as a GeoJSON \`Point\` (\`coordinates: [longitude, latitude]\`) on the user document and broadcasts \`updateDeliveryLocation\` to listening clients.
4. **Disconnect cleanup:** On \`disconnect\`, the server clears \`socketId\` and marks \`isOnline: false\`.

Making \`io\` accessible via \`app.set("io", io)\` lets REST controllers persist order state to MongoDB *first* and emit Socket.IO updates only after the database write succeeds—ensuring clients see accurate state even after a browser refresh.

## Payments, Media Uploads, and Client State

- **Razorpay checkout:** Online payments are created and verified on the backend via the \`razorpay\` SDK before confirming paid order states.
- **Cloudinary + Multer:** Restaurant and food item images upload via \`multer\` middleware into Cloudinary so the database stores lightweight CDN URLs rather than binary blobs.
- **Redux Toolkit:** Client-side state synchronizes cart items, active city/location, user role, and order updates without prop-drilling across multi-role views.
`.trim(),
  },
  {
    id: "building-prepmind-ai",
    slug: "building-prepmind-ai-study-workflows-gemini-stripe",
    title: "Building PrepMind AI: From AI-Generated Notes to Complete Study Workflows",
    subtitle: "Combining Google Gemini AI, Mermaid diagrams, Recharts visualizations, PDFKit export, Firebase auth, and Stripe credit webhooks.",
    description:
      "How PrepMind AI (ExamNotesAI) structures AI-generated study notes into revision summaries, Mermaid diagrams, downloadable PDFs, and Stripe-backed credit workflows.",
    seoTitle: "Building PrepMind AI: Study Workflows with Gemini, Mermaid & Stripe",
    metaDescription:
      "Architecture of PrepMind AI (ExamNotesAI): Express 5 API, Google Gemini note synthesis, Mermaid diagrams, PDFKit export, Firebase + JWT auth, and Stripe webhooks.",
    category: "Engineering Projects",
    tags: ["Gemini API", "React", "Express", "Stripe", "Firebase"],
    date: "2026-12-14",
    readTime: "7 min read",
    coverImage: "/blog/prepmind-cover.png",
    coverAlt: "PrepMind AI study platform live screenshot",
    featured: false,
    archive: false,
    metricBadge: "Engineering Case Study · Gemini + Stripe",
    relatedSlugs: [
      "vingo-real-time-order-tracking-food-delivery-architecture",
      "building-competitive-programming-tracker-streaks-revision-analytics",
      "rest-api-design-best-practices",
    ],
    content: `
When students revise for technical exams, raw LLM chat outputs are rarely usable as study material—text walls lack hierarchy, diagrams, and clean export. I built [PrepMind AI (ExamNotesAI)](https://github.com/priyanshuguptacoder/ExamNotesAI) (live at [prepmind-ai-xpzl.onrender.com](https://prepmind-ai-xpzl.onrender.com/)) to turn study topics into structured, exam-oriented notes, diagrams, and downloadable PDFs.

## End-to-End Study Workflow Architecture

The application splits into a **React 19 + Vite** frontend (\`client/\`) and an **Express 5 + Mongoose 9** backend (\`server/\`):

- **Client state & rendering:** Uses \`@reduxjs/toolkit\`, \`react-router-dom\` routes (\`/\`, \`/auth\`, \`/notes\`, \`/history\`, \`/pricing\`, \`/payment-success\`, \`/payment-failed\`), \`react-markdown\` for structured text, \`mermaid\` for flow/architecture diagrams, and \`recharts\` for visual topic charts.
- **Server & persistence:** Exposes clean REST endpoints under \`/api/auth\`, \`/api/user\`, \`/api/notes\`, \`/api/pdf\`, and \`/api/credit\` backed by MongoDB.

## Authentication: Firebase + HTTP-Only JWT Cookies

Users sign in via **Firebase Google Authentication** on the client, which sends the verified user payload to \`POST /api/auth/google\`. The Express backend issues a signed JWT stored in a cookie (\`cookie-parser\` + \`jsonwebtoken\`) and validates session state on protected endpoints like \`GET /api/user/currentuser\` and \`GET /api/notes/getnotes\`.

## Structured AI Notes, Diagrams, and PDFKit Export

Calling Google Gemini (\`GEMINI_API_KEY\`) via \`POST /api/notes/generate-notes\` produces structured sections rather than unstructured paragraphs—allowing the React client to render:
- Exam-focused revision summaries and bullet points.
- Embedded **Mermaid diagrams** (\`mermaid\`) and **Recharts** visualizations where conceptual flows help retention.
- **Saved notes history** (\`GET /api/notes/getnotes\`, \`GET /api/notes/:id\`) so generated material remains reusable.
- **Server-side PDF export** via \`POST /api/pdf/generate-pdf\` powered by **PDFKit** on the Express backend.

## Credit Workflows and Stripe Webhook Verification

Generating AI study packets and PDFs consumes user credits (with free starter credits on signup). When a user purchases additional credits on \`/pricing\`:
1. The client initiates a checkout session through \`POST /api/credit/order\` using the **Stripe** SDK (\`stripe\`).
2. Credits are **not** granted purely from a client-side redirect to \`/payment-success\`. Instead, Stripe delivers signed events to \`POST /api/credits/webhook\`, verified using \`STRIPE_WEBHOOK_SECRET\` before updating the user's MongoDB credit balance.

Separating UI rendering, AI note synthesis, PDF generation, and webhook-verified Stripe fulfillment keeps every moving part testable and prevents client-side credit tampering.
`.trim(),
  },
  {
    id: "problem-review-loop",
    slug: "problem-review-loop-reusable-dsa-knowledge",
    title: "The Problem Review Loop: Turning Solved DSA Problems into Reusable Knowledge",
    subtitle: "Why most DSA practice fades after a few weeks—and a concrete 4-step review loop that turns solved problems into long-term pattern recall.",
    description:
      "A practical review system for DSA and competitive programming: diagnosing failure modes, distilling invariants, and scheduling spaced revisits.",
    seoTitle: "The Problem Review Loop: Retaining DSA Patterns Long-Term",
    metaDescription:
      "How to turn solved LeetCode and Codeforces problems into reusable algorithmic knowledge using mistake tagging, invariant summaries, and spaced repetition.",
    category: "DSA Guides",
    tags: ["DSA", "Spaced Repetition", "Problem Solving", "Algorithms"],
    date: "2026-12-14",
    readTime: "6 min read",
    coverImage: "/blog/problem-review-loop.png",
    coverAlt: "The Problem Review Loop — DSA Retention cover",
    featured: false,
    archive: false,
    relatedSlugs: [
      "beyond-1600-problems-competitive-programming-journey",
      "building-competitive-programming-tracker-streaks-revision-analytics",
      "from-leetcode-practice-to-knight-1982",
    ],
    content: `
Solving a problem once—especially after checking a hint or reading an editorial—creates an illusion of mastery. Three weeks later, seeing a slight variation feels like starting from zero. That exact frustration is why I built spaced repetition into my Competitive Programming Tracker and standardized my own review loop.

## Step 1: Capture the True Failure Reason

When a problem takes too long or needs hints, an "Accepted" verdict hides *why* you struggled. Categorize the root cause immediately:
- **Pattern not recognized:** You knew the algorithm once named, but did not recognize the trigger in the problem statement.
- **Edge case missed:** The core logic was right, but empty arrays, duplicates, or \`0\` broke it.
- **Complexity bottleneck:** You found an \`O(n^2)\` idea when constraints demanded \`O(n log n)\`.
- **Implementation bug:** Off-by-one indexing, overflow, or unreset state.

## Step 2: Summarize the Invariant in Two Sentences

Skip writing long essays. Write two lines:
1. **Trigger:** *What clue in the problem pointed to the technique?* (e.g., "Minimize the maximum value -> binary search on the answer.")
2. **Core invariant:** *What property stays true at every step?*

## Step 3: Schedule an Untimed Cold Re-Solve

Instead of re-reading your old code, re-solve flagged problems cold after a growing interval (for example, 3 days, then 7 days, then 21 days—the same SM-2 idea used in spaced repetition). Re-implementing from scratch without looking at hints verifies true recall.

## Step 4: Retire Mastered Problems

Once you solve a previously missed problem cleanly from scratch within target time, mark it mastered and move your time to genuinely harder concepts. Review time should shrink your weak spots, not turn into busywork.
`.trim(),
  },
  {
    id: "leetcode-vs-codeforces",
    slug: "leetcode-vs-codeforces-problem-solving-skills",
    title: "LeetCode vs Codeforces: Different Platforms, Different Problem-Solving Skills",
    subtitle: "Comparing problem styles, algorithmic breadth, and how practicing both improves interview readiness and contest adaptability.",
    description:
      `An objective comparison of LeetCode and Codeforces based on solving ${formatProblemCount(stats.leetcode.problemsSolved)} LeetCode and ${formatProblemCount(stats.codeforces.problemsSolved)} Codeforces problems—and how to balance both.`,
    seoTitle: "LeetCode vs Codeforces: Comparing Skills & Contest Practice",
    metaDescription:
      "How LeetCode (interview DSA patterns) and Codeforces (constructive math, proofs, and fast debugging) build complementary software engineering problem-solving skills.",
    category: "Competitive Programming",
    tags: ["LeetCode", "Codeforces", "Competitive Programming", "DSA"],
    date: "2026-12-14",
    readTime: "6 min read",
    coverImage: "/blog/leetcode-vs-codeforces.png",
    coverAlt: "LeetCode vs Codeforces comparison cover",
    featured: false,
    archive: false,
    relatedSlugs: [
      "beyond-1600-problems-competitive-programming-journey",
      "from-leetcode-practice-to-knight-1982",
      "codeforces-specialist-1510-contest-strategy",
    ],
    content: `
With **${formatProblemCount(stats.leetcode.problemsSolved)}** solved on LeetCode (${stats.leetcode.tier}, ${formatExactRating(stats.leetcode.rating)}) and **${formatProblemCount(stats.codeforces.problemsSolved)}** solved on Codeforces (${stats.codeforces.tier}, ${formatExactRating(stats.codeforces.rating)}), I frequently get asked which platform is "better." The honest answer is that they train noticeably different muscles.

## How the Platforms Differ

| Dimension | LeetCode | Codeforces |
|---|---|---|
| **Primary Strength** | Classic DSA & interview patterns | Constructive math, greedy proofs, ad-hoc reasoning |
| **Input / Boilerplate** | Function signature provided | Full standard I/O parsing & multi-test setup |
| **Problem Framing** | Clear structural hints (trees, linked lists, grids) | Story framing hiding mathematical invariants |
| **Contest Duration** | 90 minutes (4 problems) | ~2 hours (5–8 problems, Div. 2 / Div. 3) |

## What LeetCode Teaches Best

LeetCode excels at building fluency with standard data structures: binary trees, tries, heaps, sliding windows, topological sort, and classic DP states. Because inputs are already structured as function parameters, you spend nearly 100% of your energy on algorithmic logic and clean edge-case handling.

## What Codeforces Teaches Best

Codeforces strips away predictable template labels. A Div. 2 B or C problem often requires spotting a parity invariant, proving a greedy exchange argument, or reading constraints carefully to avoid subtle \`O(n^2)\` pitfalls across \`10^4\` test cases. It also forces faster debugging from scratch when only "Wrong Answer on test 2" is shown.

## Combining Both Without Burning Out

If your goal is strong algorithmic fundamentals plus solid technical interview performance:
- Use **LeetCode** to master core DSA patterns and timed 90-minute contest execution.
- Use **Codeforces** to prevent over-reliance on memorized templates and build sharper mathematical intuition.

Neither platform replaces real software projects—but practicing both deliberately gives you noticeably calmer problem-solving habits when tackling unfamiliar systems or algorithmic challenges.
`.trim(),
  },
  ];
}

export const engineeringBlogs: Blog[] = createEngineeringBlogs(PORTFOLIO_STATS);
