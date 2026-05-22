// src/components/ToolCard.tsx
import NextLink from "next/link";
import { Braces, Binary, Link, Play, Code2, GitCompare, Key, FileText, Palette, Fingerprint, Clock, Code, Paintbrush, Type } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Braces, Binary, Link, Play, Code2, GitCompare, Key, FileText,
  Palette, Fingerprint, Clock, Code, Paintbrush, Type,
};

export default function ToolCard({
  name,
  description,
  slug,
  icon,
}: {
  name: string;
  description: string;
  slug: string;
  icon: string;
}) {
  const Icon = iconMap[icon] || Code;

  return (
    <NextLink
      href={`/tools/${slug}/`}
      className="block p-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-all hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-md bg-[var(--color-accent)]/10">
          <Icon className="w-5 h-5 text-[var(--color-accent)]" />
        </div>
        <h3 className="font-semibold text-[var(--color-text)]">{name}</h3>
      </div>
      <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
    </NextLink>
  );
}
