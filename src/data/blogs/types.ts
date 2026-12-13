export type BlogCategory =
  | "Competitive Programming"
  | "LeetCode"
  | "Codeforces"
  | "Engineering Projects"
  | "Backend"
  | "DSA Guides";

export const BLOG_CATEGORIES: readonly ("All" | BlogCategory)[] = [
  "All",
  "Competitive Programming",
  "LeetCode",
  "Codeforces",
  "Engineering Projects",
  "Backend",
  "DSA Guides",
];

export interface Blog {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  category: BlogCategory;
  tags: string[];
  date: string;
  updatedDate?: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  featured: "primary" | "supporting" | false;
  archive: boolean;
  metricBadge?: string;
  content: string;
  relatedSlugs: string[];
}
