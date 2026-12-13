import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  blogs,
  FEATURED_PRIMARY_SLUG,
  FEATURED_SUPPORTING_SLUGS,
  LEGACY_SLUG_REDIRECTS,
  getBlogBySlug,
  resolveLegacySlug,
  getPrimaryFeaturedBlog,
  getSupportingFeaturedBlogs,
  getHomepageFeaturedBlogs,
  getRelatedBlogs,
  filterAndSearchBlogs,
} from "@/data/blogs";
import { extractHeadings } from "@/components/blog/markdownUtils";

describe("Blog data model and helpers", () => {
  it("contains unique slugs and unique IDs across all articles", () => {
    const slugs = blogs.map((b) => b.slug);
    const ids = blogs.map((b) => b.id);
    expect(new Set(slugs).size).toBe(blogs.length);
    expect(new Set(ids).size).toBe(blogs.length);
  });

  it("verifies every article has a valid cover image, non-empty content, and valid related slugs", () => {
    for (const blog of blogs) {
      expect(blog.content.trim().length).toBeGreaterThan(200);
      expect(blog.readTime).toMatch(/^\d+ min read$/);
      expect(blog.coverImage.startsWith("/")).toBe(true);

      const coverPath = path.resolve(process.cwd(), "public", blog.coverImage.slice(1));
      expect(fs.existsSync(coverPath)).toBe(true);

      for (const relatedSlug of blog.relatedSlugs) {
        expect(getBlogBySlug(relatedSlug)).toBeDefined();
      }
    }
  });

  it("explicitly selects the three featured competitive programming articles", () => {
    const primary = getPrimaryFeaturedBlog();
    const supporting = getSupportingFeaturedBlogs();
    const homepageThree = getHomepageFeaturedBlogs();

    expect(primary.slug).toBe(FEATURED_PRIMARY_SLUG);
    expect(supporting.map((b) => b.slug)).toEqual([...FEATURED_SUPPORTING_SLUGS]);
    expect(homepageThree).toHaveLength(3);
  });

  it("resolves legacy 300-leetcode URL redirect to the Knight 1982 article", () => {
    const target = resolveLegacySlug("how-i-solved-300-leetcode-problems");
    expect(target).toBe(LEGACY_SLUG_REDIRECTS["how-i-solved-300-leetcode-problems"]);
    expect(getBlogBySlug(target!)).toBeDefined();
    expect(resolveLegacySlug("unknown-slug")).toBeNull();
  });

  it("handles article lookup and missing slugs safely", () => {
    expect(getBlogBySlug("3sum-solution-leetcode-15")?.title).toContain("3Sum");
    expect(getBlogBySlug("non-existent-article-slug")).toBeUndefined();
    expect(getRelatedBlogs("non-existent-article-slug")).toEqual([]);
  });

  it("filters by category and searches across titles, descriptions, categories, and tags", () => {
    const engProjects = filterAndSearchBlogs("Engineering Projects", "");
    expect(engProjects).toHaveLength(3);

    const stripeMatches = filterAndSearchBlogs("All", "Stripe");
    expect(stripeMatches.some((b) => b.slug.includes("prepmind-ai"))).toBe(true);

    const socketMatches = filterAndSearchBlogs("Engineering Projects", "Socket.IO");
    expect(socketMatches).toHaveLength(1);
    expect(socketMatches[0].slug).toContain("vingo");

    const emptyMatches = filterAndSearchBlogs("Codeforces", "no-such-term-xyz");
    expect(emptyMatches).toEqual([]);
  });

  it("extracts table-of-contents headings cleanly from markdown content", () => {
    const primary = getPrimaryFeaturedBlog();
    const headings = extractHeadings(primary.content);
    expect(headings.length).toBeGreaterThanOrEqual(4);
    expect(headings.every((h) => h.id.length > 0 && h.text.length > 0)).toBe(true);
  });
});
