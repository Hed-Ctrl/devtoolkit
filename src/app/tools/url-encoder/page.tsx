// src/app/tools/url-encoder/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import UrlEncoder from "@/components/tools/UrlEncoder";

export const metadata: Metadata = {
  title: "URL Encoder & Decoder — Free Online URL Encoding Tool",
  description:
    "Free online URL encoder and decoder. Encode URLs for safe transmission or decode percent-encoded strings back to readable text. Batch processing supported.",
};

export default function UrlEncoderPage() {
  return (
    <ToolLayout
      title="URL Encoder & Decoder"
      description="Encode special characters in URLs for safe web transmission, or decode percent-encoded strings back to plain text."
      usageTips={[
        "Select 'Encode' to convert text to URL-safe percent-encoded format.",
        "Select 'Decode' to convert percent-encoded strings back to readable text.",
        "Use 'Batch Encode/Decode' to process multiple lines at once — each line is processed separately.",
        "Encoding replaces special characters like spaces (%20), ampersands (%26), and more.",
        "Click 'Copy' to copy the result to your clipboard.",
      ]}
    >
      <UrlEncoder />
    </ToolLayout>
  );
}
