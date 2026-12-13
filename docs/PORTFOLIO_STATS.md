# How to Update Portfolio Statistics

All competitive programming ratings, problem counts, consistency metrics, academic CGPA, and external profile URLs are managed from a single file:

- **Primary source of truth:** `src/lib/portfolioStats.ts`

Updating a value in `PORTFOLIO_STATS` or `PROFILE_LINKS` propagates automatically across:
- **Hero** (`src/components/Hero.tsx`) — all social and coding profile links
- **Competitive Programming** (`src/components/CompetitiveProgramming.tsx`) — totals, streak, active days, platform ratings, badges, solved counts, handles, and links
- **About** (`src/components/About.tsx`) — total problems solved, active days, CGPA, and platform tier mentions
- **Writing Preview & Blog** (`src/components/WritingPreview.tsx`, `src/pages/blog/index.tsx`, `src/data/blogs/featured.ts`, `src/data/blogs/engineering.ts`) — featured story titles, metric badges, credibility strip, and SEO descriptions
- **Contact** (`src/components/Contact.tsx`) — GitHub, LinkedIn, LeetCode, Codeforces, CodeChef, AtCoder, and Codolio links

---

## Sections Inside `PORTFOLIO_STATS`

1. **`total.problemsSolved`** (`number`): Combined problems solved across platforms (formatted automatically as `1600+` / `1,600+`).
2. **`leetcode`**:
   - `handle`: Your LeetCode username (`invisiblemanfromheart`)
   - `problemsSolved`: Solved count (formatted with `+`, e.g., `850+`)
   - `rating`: Exact numeric contest rating (rendered without `+`, e.g., `1982`)
   - `tier`: Rank label (e.g., `Knight`)
   - `topPercentage`: Contest standing percentage (e.g., `3.50%`)
3. **`codeforces`**: `handle`, `problemsSolved`, `rating`, `tier` (e.g., `1510`, `Specialist`).
4. **`codechef`**: `handle`, `rating`, `starCount` (single numeric value such as `3` — `"3 Star"` and `"⭐️⭐️⭐️"` are derived automatically).
5. **`atcoder`**: `handle`, `rating`, `tier` (e.g., `886`, `Green`).
6. **`consistency`**: `streak` (days) and `activeDays` (days).
7. **`education`**: `cgpa` (e.g., `8.16`).

---

## Sections Inside `PROFILE_LINKS`

Update any external URL once inside `PROFILE_LINKS` (`github`, `linkedin`, `leetcode`, `codeforces`, `codechef`, `atcoder`, `codolio`) and every navigation link across Hero, Competitive Programming, and Contact will update automatically.

---

## Manually Maintained vs. Automatically Derived

- **Manually maintained:** Raw numeric counts, exact ratings, rank tiers, handles, streak/active-day counts, CGPA, and URLs in `src/lib/portfolioStats.ts` (plus static HTML `<script type="application/ld+json">` and static PNG cover images in `public/` when you refresh snapshots).
- **Automatically derived:** `STATS_LABELS`, `PROFILE_INFO`, `CURRENT_STATS_SUMMARY`, CodeChef star strings/labels (`formatCodeChefTier`, `formatCodeChefStars`), `+` suffixes (`formatProblemCount`), featured article metric badges/titles/descriptions, and all React UI components.
