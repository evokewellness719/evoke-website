import { getPublishedPosts } from "@/lib/blog-posts";

export const revalidate = 3600;

export default function sitemap() {
  const base = "https://evokewellness.net";

  const staticPages = [
    { url: base, lastModified: new Date(), priority: 1.0 },
    { url: `${base}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${base}/mental-health`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/rooted`, lastModified: new Date(), priority: 0.8 },
    // HIDDEN Dec 21, 2026 per Joe: loyalty pages unlisted, not deleted. Uncomment to restore.
    // { url: `${base}/loyalty`, lastModified: new Date(), priority: 0.8 },
    // { url: `${base}/loyalty/partner`, lastModified: new Date(), priority: 0.7 },
    { url: `${base}/blog`, lastModified: new Date(), priority: 0.9 },
    { url: `${base}/events`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/contact`, lastModified: new Date(), priority: 0.7 },
    { url: `${base}/faq`, lastModified: new Date(), priority: 0.6 },
  ];

  const blogPages = getPublishedPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}
