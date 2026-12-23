import type { MetadataRoute } from "next";

// AI search / retrieval crawlers are explicitly allowed so assistants such as
// ChatGPT, Claude, Perplexity, and Gemini can find and cite this site.
// Training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) are also
// allowed by default for visibility; disallowing them would opt out of
// training use but can reduce how well models know this business.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/loyalty", "/loyalty/partner", "/api/"];
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow,
      })),
    ],
    sitemap: "https://evokewellness.net/sitemap.xml",
  };
}
