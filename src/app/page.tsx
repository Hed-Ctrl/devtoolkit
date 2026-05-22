// src/app/page.tsx
import ToolCard from "@/components/ToolCard";
import { tools, categories } from "@/data/tools";

export default function Home() {
  const featured = tools.filter((t) => t.featured);

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-24 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-[var(--color-text)]">
          Free Online Developer Tools
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-8">
          {tools.length}+ free tools for developers. Format JSON, encode Base64,
          test regex, play M3U8 streams, and more. No sign-up, no ads for paywalls — just tools that work.
        </p>
        <div className="flex items-center justify-center gap-2 text-sm text-[var(--color-text-secondary)]">
          <span className="px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)]">
            {tools.length} Tools
          </span>
          <span className="px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)]">
            {categories.length} Categories
          </span>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold mb-6 text-[var(--color-text)]">Featured Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((tool) => (
            <ToolCard key={tool.slug} {...tool} />
          ))}
        </div>
      </section>

      {/* All Tools by Category */}
      {categories.map((cat) => {
        const catTools = tools.filter((t) => t.category === cat);
        return (
          <section key={cat} className="max-w-6xl mx-auto px-4 pb-16">
            <h2 className="text-2xl font-bold mb-6 text-[var(--color-text)]">{cat}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {catTools.map((tool) => (
                <ToolCard key={tool.slug} {...tool} />
              ))}
            </div>
          </section>
        );
      })}

      {/* Recent Articles (placeholder — populated in Phase 3) */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold mb-6 text-[var(--color-text)]">Recent Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {["Getting Started with JSON", "Why Base64 Matters", "URL Encoding Explained"].map(
            (title) => (
              <div
                key={title}
                className="p-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                <h3 className="font-semibold mb-2 text-[var(--color-text)]">{title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Coming soon — in-depth tutorial with examples and embedded tools.
                </p>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
