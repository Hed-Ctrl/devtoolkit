// src/app/tools/lorem-ipsum/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import LoremIpsum from "@/components/tools/LoremIpsum";

export const metadata: Metadata = {
  title: "Lorem Ipsum Generator — Free Placeholder Text Generator",
  description:
    "Generate Lorem Ipsum placeholder text for your designs and mockups. Choose paragraphs, sentences, or words with customizable counts. Free online tool.",
};

export default function LoremIpsumPage() {
  return (
    <ToolLayout
      title="Lorem Ipsum Generator"
      description="Generate placeholder text for your mockups, wireframes, and designs. Choose between paragraphs, sentences, or words with customizable counts."
      usageTips={[
        "Select 'Paragraphs' to generate full paragraphs of Lorem Ipsum text.",
        "Select 'Sentences' for shorter placeholder text segments.",
        "Select 'Words' to generate individual placeholder words.",
        "Set the count to control how many paragraphs, sentences, or words to generate.",
        "Check 'Start with Lorem ipsum' to always begin with the classic opening.",
        "Click 'Copy' to copy all generated text to your clipboard.",
      ]}
    >
      <LoremIpsum />
    </ToolLayout>
  );
}
