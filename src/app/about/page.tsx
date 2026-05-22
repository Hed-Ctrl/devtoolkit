// src/app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About DevToolkit — Free Online Developer Tools",
  description:
    "Learn about DevToolkit — a collection of free online tools for developers. Built for speed, privacy, and simplicity.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-[var(--color-text)]">About DevToolkit</h1>

      <div className="prose prose-invert max-w-none space-y-4 text-[var(--color-text-secondary)]">
        <p>
          DevToolkit is a collection of free online tools for developers. Every tool runs
          entirely in your browser — no data is sent to any server, no accounts required,
          and no tracking. Your input stays on your machine.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-text)] mt-8">Why DevToolkit?</h2>
        <p>
          We got tired of developer tools that require sign-ups, push paywalls mid-use,
          or inject tracking scripts. DevToolkit is different: every tool is client-side,
          open-source, and ad-supported so we can keep it free forever.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-text)] mt-8">Privacy First</h2>
        <p>
          All processing happens locally in your browser. When you format JSON, encode
          Base64, or test a regex — the data never leaves your device. We do not use
          analytics trackers that collect personal information.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-text)] mt-8">Contact</h2>
        <p>
          Have a suggestion for a new tool? Found a bug? Open an issue on our GitHub
          repository or reach out via email.
        </p>
      </div>
    </div>
  );
}
