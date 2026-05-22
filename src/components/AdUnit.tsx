// src/components/AdUnit.tsx
export default function AdUnit({ slot, format = "auto" }: { slot: string; format?: string }) {
  // Only render real AdSense in production builds
  // For development, show a labeled placeholder
  return (
    <div className="my-8 flex items-center justify-center rounded-lg border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] min-h-[90px]">
      <span className="text-xs text-[var(--color-text-secondary)]">
        AdSense Unit — {slot} ({format})
      </span>
    </div>
  );
}
