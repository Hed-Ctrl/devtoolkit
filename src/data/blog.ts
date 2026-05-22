// src/data/blog.ts

export interface BlogMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
}

export const articles: BlogMeta[] = [
  {
    slug: "understanding-base64-encoding",
    title: "Understanding Base64 Encoding: A Practical Guide for Developers",
    description: "Learn how Base64 encoding works under the hood, when to use it, and common pitfalls. Includes practical examples for images, data URIs, and API authentication.",
    date: "2026-06-01",
    readingTime: "8 min read",
    category: "Programming Fundamentals",
    tags: ["base64", "encoding", "binary", "data-uri"],
  },
  {
    slug: "debug-jwt-without-code",
    title: "How to Debug JWTs Without Writing Code",
    description: "Master JWT debugging: decode tokens, verify signatures, detect expiration, and troubleshoot common authentication issues — all without writing a single line of code.",
    date: "2026-06-05",
    readingTime: "7 min read",
    category: "Tool Deep-Dive",
    tags: ["jwt", "authentication", "debugging", "security"],
  },
  {
    slug: "backend-developer-tools",
    title: "10 Free Online Tools Every Backend Developer Should Bookmark",
    description: "A curated collection of browser-based tools for backend developers. JSON formatting, timestamp conversion, JWT debugging, regex testing, and more — no installation required.",
    date: "2026-06-10",
    readingTime: "9 min read",
    category: "Productivity",
    tags: ["tools", "productivity", "backend", "workflow"],
  },
  {
    slug: "mastering-regular-expressions",
    title: "Mastering Regular Expressions: From Basics to Advanced Patterns",
    description: "A comprehensive guide to regex — from literal characters to lookaheads and backreferences. Includes tested patterns for email, URLs, dates, and more.",
    date: "2026-06-15",
    readingTime: "11 min read",
    category: "Programming Fundamentals",
    tags: ["regex", "pattern-matching", "text-processing", "tutorial"],
  },
  {
    slug: "css-gradients-modern-web",
    title: "CSS Gradients in Modern Web Design: Beyond the Basics",
    description: "Explore advanced CSS gradient techniques: multi-stop gradients, conic gradients, animated gradients, and how to use them for accessible, performant visual effects.",
    date: "2026-06-20",
    readingTime: "8 min read",
    category: "Frontend",
    tags: ["css", "gradients", "web-design", "frontend"],
  },
  {
    slug: "uuid-guide-developers",
    title: "UUIDs Explained: v1, v4, and When to Use Each",
    description: "Everything you need to know about UUIDs: how v1 and v4 are generated, collision probability, database performance implications, and best practices for modern applications.",
    date: "2026-06-25",
    readingTime: "9 min read",
    category: "Programming Fundamentals",
    tags: ["uuid", "database", "identifiers", "distributed-systems"],
  },
];

export function getArticle(slug: string): BlogMeta | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): BlogMeta[] {
  return articles.filter((a) => a.category === category);
}
