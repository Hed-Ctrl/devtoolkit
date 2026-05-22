// src/components/Footer.tsx
import Link from "next/link";
import { Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--color-text-secondary)]">
          &copy; {new Date().getFullYear()} DevToolkit. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/about/" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]">
            About
          </Link>
          <Link href="/privacy/" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]">
            Privacy Policy
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
