// src/app/tools/diff-checker/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import DiffChecker from "@/components/tools/DiffChecker";

export const metadata: Metadata = {
  title: "Diff Checker — Free Online Text Comparison Tool",
  description:
    "Compare text differences online with side-by-side diff view. Find changes between two texts instantly with line-level highlighting. Free diff tool for developers.",
};

export default function DiffCheckerPage() {
  return (
    <ToolLayout
      title="Diff Checker"
      description="Compare two text blocks side by side. Find added, removed, and unchanged lines with color-coded highlighting."
      usageTips={[
        "Paste your original text in the left panel and modified text in the right panel.",
        "Click 'Compare' to compute the diff — added lines are green, removed lines are red.",
        "Both panels scroll together showing aligned lines for easy comparison.",
        "The change count at the top tells you how many lines differ.",
        "Click 'Clear' to reset both panels and start fresh.",
      ]}
    >
      <DiffChecker />
    </ToolLayout>
  );
}
