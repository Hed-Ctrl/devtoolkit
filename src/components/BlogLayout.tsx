// src/components/BlogLayout.tsx
import type { ReactNode } from "react";
import Link from "next/link";
import AdUnit from "./AdUnit";

interface BlogLayoutProps {
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
  children: ReactNode;
}

export default function BlogLayout({
  title,
  description,
  date,
  readingTime,
  category,
  tags,
  children,
}: BlogLayoutProps) {
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] mb-3">
          <Link href="/blog/" className="hover:text-[var(--color-accent)] transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-[var(--color-surface)] border border-[var(--color-border)]">
            {category}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[var(--color-text)] leading-tight">
          {title}
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-4">
          {description}
        </p>
        <div className="flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
          <time dateTime={date}>{date}</time>
          <span>{readingTime}</span>
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Ad After Header */}
      <AdUnit slot="blog-header" />

      {/* Content */}
      <div className="prose prose-lg max-w-none text-[var(--color-text)]">
        {children}
      </div>

      {/* Mid-Content Ad */}
      <AdUnit slot="blog-mid-content" />

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-[var(--color-border)]">
        <Link
          href="/blog/"
          className="text-sm text-[var(--color-accent)] hover:underline"
        >
          ← Back to all articles
        </Link>
      </footer>

      {/* Bottom Ad */}
      <AdUnit slot="blog-footer" />
    </article>
  );
}
