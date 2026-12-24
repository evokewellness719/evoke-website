import { getPublishedPosts } from "@/lib/blog-posts";

export const revalidate = 3600;

export default function sitemap() {
  const base = "https://evokewellness.net";

  const staticPages = [
    { url: base, lastModified: new Date(), priority: 1.0, changeFrequency: "weekly" },
    { url: `${base}/about`, lastModified: new Date(), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/services`, lastModified: new Date(), priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/consultation`, lastModified: new Date(), priority: 0.95, changeFrequency: "weekly" },
    { url: `${base}/mental-health`, lastModified: new Date(), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/rooted`, lastModified: new Date(), priority: 0.8, changeFrequency: "monthly" },
    // HIDDEN Dec 21, 2026 per Joe: loyalty pages unlisted, not deleted. Uncomment to restore.
    // { url: `${base}/loyalty`, lastModified: new Date(), priority: 0.8, changeFrequency: "monthly" },
    // { url: `${base}/loyalty/partner`, lastModified: new Date(), priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/little-fox`, lastModified: new Date(), priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/blog`, lastModified: new Date(), priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/events`, lastModified: new Date(), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/contact`, lastModified: new Date(), priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/faq`, lastModified: new Date(), priority: 0.6, changeFrequency: "monthly" },
  ];

  const blogPages = getPublishedPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    priority: 0.7,
    changeFrequency: "monthly",
  }));

  return [...staticPages, ...blogPages];
}
