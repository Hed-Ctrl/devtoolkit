// src/app/tools/regex-tester/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import RegexTester from "@/components/tools/RegexTester";

export const metadata: Metadata = {
  title: "Regex Tester — Free Online Regular Expression Testing Tool",
  description:
    "Test regular expressions online with real-time results. Match and replace modes, common pattern templates, and flag support. Free regex tester for developers.",
};

export default function RegexTesterPage() {
  return (
    <ToolLayout
      title="Regex Tester"
      description="Test regular expressions against sample text with instant match results and replace mode. Includes common pattern templates for quick reference."
      usageTips={[
        "Enter your regular expression in the pattern field (e.g. \\d+ for digits).",
        "Set flags like g (global), i (case-insensitive), m (multiline).",
        "Choose 'Match' mode to find all matches, or 'Replace' mode to substitute text.",
        "Paste or type your test string in the text area below.",
        "Click any template button to load a common pattern (email, URL, IPv4, etc.).",
        "Click 'Copy' to copy all matches or the replacement result.",
      ]}
    >
      <RegexTester />
    </ToolLayout>
  );
}
