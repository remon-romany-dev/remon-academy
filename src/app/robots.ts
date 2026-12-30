import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

const publicRule = {
  allow: "/",
  disallow: ["/account", "/admin", "/login", "/register", "/api/", "/checkout"],
};

const readers = [
  "*",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: readers.map((userAgent) => ({ userAgent, ...publicRule })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
