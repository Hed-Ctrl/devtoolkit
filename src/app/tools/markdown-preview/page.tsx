// src/app/tools/markdown-preview/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import MarkdownPreview from "@/components/tools/MarkdownPreview";

export const metadata: Metadata = {
  title: "Markdown Preview — Free Online Markdown Editor & Preview",
  description:
    "Live Markdown preview with GitHub-flavored rendering. Edit Markdown and see HTML output in real-time. Copy or download the rendered HTML. Free online tool.",
};

export default function MarkdownPreviewPage() {
  return (
    <ToolLayout
      title="Markdown Preview"
      description="Write and preview Markdown in real-time with GitHub-flavored rendering (tables, task lists, code blocks, and more). Copy or download the HTML output."
      usageTips={[
        "Type or paste Markdown in the left panel — the right panel previews it live.",
        "Supports GitHub-Flavored Markdown: tables, task lists, strikethrough, and more.",
        "Code blocks with language tags get syntax-highlighted in the preview.",
        "Click 'Copy HTML' to copy the rendered HTML to your clipboard.",
        "Click 'Download HTML' to save the rendered output as an .html file.",
      ]}
    >
      <MarkdownPreview />
    </ToolLayout>
  );
}
