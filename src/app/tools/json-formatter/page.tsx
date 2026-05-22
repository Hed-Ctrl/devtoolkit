// src/app/tools/json-formatter/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import JsonFormatter from "@/components/tools/JsonFormatter";

export const metadata: Metadata = {
  title: "JSON Formatter — Free Online JSON Beautifier & Validator",
  description:
    "Free online JSON formatter and validator. Beautify, compress, and validate JSON data with instant results. Tree view, copy path, and download support.",
};

export default function JsonFormatterPage() {
  return (
    <ToolLayout
      title="JSON Formatter"
      description="Format, compress, and validate JSON data. Paste your JSON, click a button, and get clean results instantly."
      usageTips={[
        "Paste or type your JSON string in the left text area.",
        "Click 'Format' to pretty-print with 2-space indentation.",
        "Click 'Compress' to minify into a single line.",
        "Click 'Validate' to check if the JSON is syntactically correct.",
        "Use 'Copy' to copy the output to clipboard, or 'Download' to save as a .json file.",
      ]}
    >
      <JsonFormatter />
    </ToolLayout>
  );
}
