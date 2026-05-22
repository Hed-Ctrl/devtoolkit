// src/app/tools/html-entity/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import HtmlEntity from "@/components/tools/HtmlEntity";

export const metadata: Metadata = {
  title: "HTML Entity Encoder & Decoder — Free Online Tool",
  description:
    "Encode and decode HTML entities online. Convert special characters like <, >, & to their HTML entity equivalents and back. Free developer tool.",
};

export default function HtmlEntityPage() {
  return (
    <ToolLayout
      title="HTML Entity Encoder & Decoder"
      description="Convert special HTML characters to their safe entity equivalents and decode entities back to plain text."
      usageTips={[
        "Select 'Encode' to convert <, >, &, \", ' to &amp;lt;, &amp;gt;, &amp;amp;, etc.",
        "Select 'Decode' to convert HTML entities back to regular characters.",
        "In decode mode, a 'Rendered Preview' shows the decoded HTML visually.",
        "Click 'Copy' to copy the result to your clipboard.",
        "Use this tool when embedding HTML snippets in web pages or documentation.",
      ]}
    >
      <HtmlEntity />
    </ToolLayout>
  );
}
