import { featuredBlogs, createFeaturedBlogs } from "./featured";
import { engineeringBlogs, createEngineeringBlogs } from "./engineering";
import { archiveBlogs } from "./archive";
import { BLOG_CATEGORIES, type Blog, type BlogCategory } from "./types";
import type { PortfolioStats } from "@/lib/portfolioStats";

export { BLOG_CATEGORIES, type Blog, type BlogCategory, createFeaturedBlogs, createEngineeringBlogs };

export const createBlogsForStats = (stats: PortfolioStats): Blog[] => [
  ...createFeaturedBlogs(stats),
  ...createEngineeringBlogs(stats),
  ...archiveBlogs,
];

export const FEATURED_PRIMARY_SLUG = "beyond-1600-problems-competitive-programming-journey";

export const FEATURED_SUPPORTING_SLUGS = [
  "from-leetcode-practice-to-knight-1982",
  "codeforces-specialist-1510-contest-strategy",
] as const;

export const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  "how-i-solved-300-leetcode-problems": "from-leetcode-practice-to-knight-1982",
};

export const blogs: Blog[] = [
  ...featuredBlogs,
  ...engineeringBlogs,
  ...archiveBlogs,
];

export const resolveLegacySlug = (slug: string): string | null =>
  LEGACY_SLUG_REDIRECTS[slug] ?? null;

export const getBlogBySlug = (slug: string): Blog | undefined =>
  blogs.find((b) => b.slug === slug);

export const getPrimaryFeaturedBlog = (): Blog =>
  getBlogBySlug(FEATURED_PRIMARY_SLUG) ?? blogs[0];

export const getSupportingFeaturedBlogs = (): Blog[] =>
  FEATURED_SUPPORTING_SLUGS.map((slug) => getBlogBySlug(slug)).filter(
    (b): b is Blog => Boolean(b)
  );

export const getHomepageFeaturedBlogs = (): Blog[] => [
  getPrimaryFeaturedBlog(),
  ...getSupportingFeaturedBlogs(),
];

export const getArchiveBlogs = (): Blog[] =>
  blogs.filter((b) => b.featured === false);

export const getRelatedBlogs = (slug: string): Blog[] => {
  const blog = getBlogBySlug(slug);
  if (!blog) return [];
  return blog.relatedSlugs
    .map((s) => getBlogBySlug(s))
    .filter((b): b is Blog => Boolean(b));
};

export const filterAndSearchBlogs = (
  category: "All" | BlogCategory,
  query: string,
  source: Blog[] = blogs
): Blog[] => {
  const normalizedQuery = query.trim().toLowerCase();

  return source.filter((blog) => {
    const matchesCategory = category === "All" || blog.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      blog.title,
      blog.subtitle,
      blog.description,
      blog.category,
      ...blog.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
};
