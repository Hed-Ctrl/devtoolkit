// src/app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/data/blog";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Blog — Developer Tools & Programming Tutorials",
  description:
    "In-depth tutorials and guides on Base64 encoding, JWT debugging, regex, CSS gradients, UUIDs, and more. Practical articles for developers who build things.",
};

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2 text-[var(--color-text)]">Blog</h1>
      <p className="text-[var(--color-text-secondary)] mb-8">
        In-depth tutorials and guides for developers. Learn practical skills with hands-on examples.
      </p>

      {/* Ad Below Header */}
      <AdUnit slot="blog-listing-banner" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}/`}
            className="block p-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-all hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] mb-3">
              <span className="px-2 py-0.5 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                {article.category}
              </span>
              <time dateTime={article.date}>{article.date}</time>
              <span>{article.readingTime}</span>
            </div>
            <h2 className="text-lg font-semibold mb-2 text-[var(--color-text)] leading-snug">
              {article.title}
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
              {article.description}
            </p>
            <div className="flex gap-1 mt-3 flex-wrap">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-1.5 py-0.5 text-xs rounded bg-[var(--color-bg)] text-[var(--color-text-secondary)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Ad */}
      <AdUnit slot="blog-listing-footer" />
    </div>
  );
}
