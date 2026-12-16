import type { MetadataRoute } from "next";
import { getAllPostsMeta } from "@/lib/blog";

const BASE_URL = "https://www.theblackfemaleengineer.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The public studio and free resources. Retired sales pages are excluded.
  const staticPages = [
    "", "/blog", "/resources", "/about", "/work-with-naya", "/content-coaching", "/executive-advisory", "/brand-partnerships", "/workshops", "/ai-video-editor-workshop",
    "/resources/content-engineering-blueprint", "/resources/3-hour-workday",
    "/resources/non-negotiable-systems-planner", "/links", "/privacy", "/terms",
  ].map(path => ({
    url: `${BASE_URL}${path}`, lastModified: new Date(),
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.8,
  }));
  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await getAllPostsMeta();
    blogEntries = posts.map(post => ({
      url: `${BASE_URL}/blog/${post.slug}`, lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: "monthly" as const, priority: 0.7,
    }));
  } catch { /* Keep the studio index available if the blog database is offline. */ }
  return [...staticPages, ...blogEntries];
}
