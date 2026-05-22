// src/components/ToolLayout.tsx
import type { ReactNode } from "react";
import AdUnit from "./AdUnit";

interface ToolLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  usageTips?: string[];
}

export default function ToolLayout({ title, description, children, usageTips }: ToolLayoutProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-[var(--color-text)]">{title}</h1>
        <p className="text-[var(--color-text-secondary)]">{description}</p>
      </div>

      {/* Tool Area */}
      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 mb-8">
        {children}
      </div>

      {/* Ad Banner Below Tool */}
      <AdUnit slot="tool-banner" />

      {/* Usage Tips */}
      {usageTips && usageTips.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-4 text-[var(--color-text)]">How to Use</h2>
          <ol className="space-y-3 list-decimal list-inside text-[var(--color-text-secondary)]">
            {usageTips.map((tip, i) => (
              <li key={i} className="pl-1">{tip}</li>
            ))}
          </ol>
        </div>
      )}

      {/* In-Content Ad */}
      <AdUnit slot="tool-in-content" />
    </div>
  );
}
