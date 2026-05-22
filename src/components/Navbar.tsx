// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { tools } from "@/data/tools";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const results = query
    ? tools.filter(
        (t) =>
          t.name.toLowerCase().includes(query.toLowerCase()) ||
          t.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-4">
        <Link href="/" className="font-bold text-lg text-[var(--color-accent)] shrink-0">
          DevToolkit
        </Link>

        {/* Search */}
        <div className="relative flex-1 max-w-sm hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-secondary)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools..."
            className="w-full pl-9 pr-3 py-1.5 text-sm rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] focus:outline-none focus:border-[var(--color-accent)]"
          />
          {results.length > 0 && (
            <div className="absolute top-full mt-1 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] shadow-lg">
              {results.map((t) => (
                <Link
                  key={t.slug}
                  href={`/tools/${t.slug}/`}
                  onClick={() => setQuery("")}
                  className="block px-3 py-2 text-sm hover:bg-[var(--color-bg)]"
                >
                  {t.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-1">
          <Link href="/blog/" className="px-3 py-1.5 text-sm rounded-md hover:bg-[var(--color-surface)] transition-colors">
            Blog
          </Link>
          <Link href="/about/" className="px-3 py-1.5 text-sm rounded-md hover:bg-[var(--color-surface)] transition-colors">
            About
          </Link>
          <ThemeToggle />
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="sm:hidden ml-auto p-2"
          aria-label="Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="sm:hidden border-t border-[var(--color-border)] px-4 py-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools..."
            className="w-full px-3 py-1.5 text-sm rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] mb-2"
          />
          {results.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}/`}
              onClick={() => { setQuery(""); setMobileOpen(false); }}
              className="block px-3 py-2 text-sm hover:bg-[var(--color-surface)] rounded"
            >
              {t.name}
            </Link>
          ))}
          <Link href="/blog/" className="block px-3 py-2 text-sm hover:bg-[var(--color-surface)] rounded">Blog</Link>
          <Link href="/about/" className="block px-3 py-2 text-sm hover:bg-[var(--color-surface)] rounded">About</Link>
        </div>
      )}
    </nav>
  );
}
