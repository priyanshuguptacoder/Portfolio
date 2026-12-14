import { describe, expect, it, vi, beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  PORTFOLIO_STATS,
  PROFILE_LINKS,
  STATS_LABELS,
  PROFILE_INFO,
  CURRENT_STATS_SUMMARY,
  createDerivedStats,
  formatProblemCount,
  formatProblemCountFormatted,
  formatExactRating,
  formatCodeChefTier,
  formatCodeChefStars,
  type PortfolioStats,
  type ProfileLinks,
} from "@/lib/portfolioStats";
import { createFeaturedBlogs } from "@/data/blogs";
import CompetitiveProgramming from "@/components/CompetitiveProgramming";
import About from "@/components/About";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import WritingPreview from "@/components/WritingPreview";
import BlogListPage from "@/pages/blog";

const MOCK_STATS: PortfolioStats = {
  total: { problemsSolved: 1850 },
  leetcode: {
    handle: "mock_lc_handle",
    problemsSolved: 990,
    rating: 2150,
    tier: "Guardian",
    topPercentage: "1.20%",
  },
  codeforces: {
    handle: "mock_cf_handle",
    problemsSolved: 640,
    rating: 1750,
    tier: "Expert",
  },
  codechef: {
    handle: "mock_cc_handle",
    rating: 1890,
    starCount: 4,
  },
  atcoder: {
    handle: "mock_ac_handle",
    rating: 1210,
    tier: "Cyan",
  },
  consistency: {
    streak: 410,
    activeDays: 425,
    asOf: "January 2027",
  },
  education: {
    cgpa: 8.75,
    graduationYear: 2030,
  },
};

const MOCK_LINKS: ProfileLinks = {
  github: "https://github.com/mockuser",
  linkedin: "https://www.linkedin.com/in/mockuser/",
  leetcode: "https://leetcode.com/u/mockuser/",
  codeforces: "https://codeforces.com/profile/mockuser",
  codechef: "https://www.codechef.com/users/mockuser",
  atcoder: "https://atcoder.jp/users/mockuser",
  codolio: "https://codolio.com/profile/mockuser",
};

beforeAll(() => {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });
});

describe("portfolioStats single source of truth", () => {
  it("stores valid canonical recorded statistics without embedded UI styles", () => {
    expect(PORTFOLIO_STATS.total.problemsSolved).toBe(1600);
    expect(PORTFOLIO_STATS.leetcode.rating).toBe(1982);
    expect(PORTFOLIO_STATS.leetcode.tier).toBe("Knight");
    expect(PORTFOLIO_STATS.codeforces.rating).toBe(1510);
    expect(PORTFOLIO_STATS.codeforces.tier).toBe("Specialist");
    expect(PORTFOLIO_STATS.codechef.starCount).toBe(3);
    expect(PORTFOLIO_STATS.atcoder.rating).toBe(886);
    expect(PORTFOLIO_STATS.consistency.streak).toBe(320);
    expect(PORTFOLIO_STATS.consistency.activeDays).toBe(325);
    expect("tierTextColor" in PORTFOLIO_STATS.atcoder).toBe(false);
    expect("stars" in PORTFOLIO_STATS.codechef).toBe(false);
  });

  it("formats problem counts with plus sign and exact ratings without plus sign", () => {
    expect(formatProblemCount(PORTFOLIO_STATS.total.problemsSolved)).toBe("1600+");
    expect(formatProblemCountFormatted(PORTFOLIO_STATS.total.problemsSolved)).toBe("1,600+");
    expect(formatProblemCount(PORTFOLIO_STATS.leetcode.problemsSolved)).toBe("850+");
    expect(formatProblemCount(PORTFOLIO_STATS.codeforces.problemsSolved)).toBe("500+");

    expect(formatExactRating(PORTFOLIO_STATS.leetcode.rating)).toBe("1982");
    expect(formatExactRating(PORTFOLIO_STATS.codeforces.rating)).toBe("1510");
    expect(formatExactRating(PORTFOLIO_STATS.codechef.rating)).toBe("1687");
    expect(formatExactRating(PORTFOLIO_STATS.atcoder.rating)).toBe("886");
    expect(formatExactRating(PORTFOLIO_STATS.leetcode.rating)).not.toContain("+");
  });

  it("derives CodeChef tier, stars, and summary labels dynamically from numeric starCount", () => {
    expect(formatCodeChefTier(3)).toBe("3 Star");
    expect(formatCodeChefStars(3)).toBe("⭐️⭐️⭐️");
    expect(STATS_LABELS.totalProblems).toBe("1600+ Problems Solved");
    expect(PROFILE_INFO.leetcode).toContain("1982");
    expect(CURRENT_STATS_SUMMARY.some((line) => line.includes("3 Star"))).toBe(true);

    const mockDerived = createDerivedStats(MOCK_STATS);
    expect(mockDerived.labels.totalProblems).toBe("1850+ Problems Solved");
    expect(mockDerived.labels.leetcodeRating).toBe("LeetCode Rating 2150");
    expect(mockDerived.labels.codingStreak).toBe("410-day coding streak");
    expect(mockDerived.profileInfo.codechef).toContain("⭐️⭐️⭐️⭐️");
    expect(mockDerived.summary.some((line) => line.includes("4 Star"))).toBe(true);
  });

  it("centralizes all seven verified profile links", () => {
    expect(PROFILE_LINKS.github).toContain("priyanshuguptacoder");
    expect(PROFILE_LINKS.linkedin).toContain("priyanshu-gupta-b98689376");
    expect(PROFILE_LINKS.leetcode).toContain("invisiblemanfromheart");
    expect(PROFILE_LINKS.codeforces).toContain("priyanshuguptacoder");
    expect(PROFILE_LINKS.codechef).toContain("priyanshu9696");
    expect(PROFILE_LINKS.atcoder).toContain("TheAlgoEdge");
    expect(PROFILE_LINKS.codolio).toContain("priyanshuguptacoder");
  });
});

describe("Component propagation with mocked statistics and links", () => {
  it("propagates mock statistics across CompetitiveProgramming summary and 4 cards", () => {
    render(<CompetitiveProgramming stats={MOCK_STATS} links={MOCK_LINKS} />);

    expect(screen.getByText("1850+")).toBeInTheDocument();
    expect(screen.getByText("410 Days")).toBeInTheDocument();
    expect(screen.getByText("As of January 2027")).toBeInTheDocument();
    expect(screen.queryByText("Active Coding Days")).not.toBeInTheDocument();
    expect(screen.getByText("2150")).toBeInTheDocument();
    expect(screen.getByText("Guardian")).toBeInTheDocument();
    expect(screen.getByText("990+")).toBeInTheDocument();
    expect(screen.getByText("Top 1.20%")).toBeInTheDocument();
    expect(screen.getByText("1750")).toBeInTheDocument();
    expect(screen.getByText("Expert")).toBeInTheDocument();
    expect(screen.getByText("640+")).toBeInTheDocument();
    expect(screen.getByText("1890")).toBeInTheDocument();
    expect(screen.getByText("4 Star")).toBeInTheDocument();
    expect(screen.getByText("1210")).toBeInTheDocument();
    expect(screen.getByText("Cyan")).toBeInTheDocument();

    expect(screen.queryByText("1982")).not.toBeInTheDocument();
    expect(screen.queryByText("1510")).not.toBeInTheDocument();
  });

  it("propagates mock stats and profile links in Hero and Contact", () => {
    const { container: heroContainer } = render(
      <Hero stats={MOCK_STATS} links={MOCK_LINKS} />
    );
    expect(screen.getByText(/Class of 2030/)).toBeInTheDocument();
    expect(screen.getByText(/LeetCode Guardian \(top 1\.2%\), Codeforces Expert, 1,850\+ problems solved/)).toBeInTheDocument();
    const heroLinks = Array.from(heroContainer.querySelectorAll("a")).map((a) =>
      a.getAttribute("href")
    );
    expect(heroLinks).toContain(MOCK_LINKS.github);
    expect(heroLinks).toContain(MOCK_LINKS.codolio);
    expect(heroLinks).not.toContain(PROFILE_LINKS.leetcode);

    const { container: contactContainer } = render(<Contact links={MOCK_LINKS} />);
    const contactLinks = Array.from(contactContainer.querySelectorAll("a")).map((a) =>
      a.getAttribute("href")
    );
    expect(contactLinks).toContain(MOCK_LINKS.linkedin);
    expect(contactLinks).toContain(MOCK_LINKS.atcoder);
    expect(contactLinks).toContain(MOCK_LINKS.codolio);
    expect(contactLinks).not.toContain(PROFILE_LINKS.codechef);
  });

  it("propagates mock stats to About, WritingPreview, and BlogListPage", () => {
    render(<About stats={MOCK_STATS} />);
    expect(screen.getByText(/1850\+ problems solved/)).toBeInTheDocument();
    expect(screen.getByText(/2025–2030/)).toBeInTheDocument();
    expect(screen.getByText(/CGPA 8\.75/)).toBeInTheDocument();
    expect(screen.getByText(/425 active coding days/)).toBeInTheDocument();

    const mockFeatured = createFeaturedBlogs(MOCK_STATS);
    render(
      <MemoryRouter>
        <WritingPreview
          primaryBlog={mockFeatured[0]}
          supportingBlogs={mockFeatured.slice(1)}
          totalCount={17}
        />
      </MemoryRouter>
    );
    expect(screen.getByText(/Beyond 1,850 Problems/)).toBeInTheDocument();
    expect(screen.getByText(/Rating 2150 · Guardian/)).toBeInTheDocument();
    expect(screen.getByText(/Rating 1750 · Expert/)).toBeInTheDocument();

    render(
      <MemoryRouter>
        <BlogListPage stats={MOCK_STATS} />
      </MemoryRouter>
    );
    expect(screen.getByText("1850+ Problems Solved")).toBeInTheDocument();
    expect(screen.getByText("Guardian · 2150")).toBeInTheDocument();
    expect(screen.getByText("Expert · 1750")).toBeInTheDocument();
  });
});
