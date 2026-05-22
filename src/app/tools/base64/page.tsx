// src/app/tools/base64/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import Base64Tool from "@/components/tools/Base64Tool";

export const metadata: Metadata = {
  title: "Base64 Encoder & Decoder — Free Online Base64 Tool",
  description:
    "Free online Base64 encoder and decoder. Encode text and images to Base64 or decode Base64 strings back to their original format.",
};

export default function Base64Page() {
  return (
    <ToolLayout
      title="Base64 Encoder & Decoder"
      description="Encode text to Base64 or decode Base64 strings. Drag and drop images for instant Base64 encoding with live preview."
      usageTips={[
        "Select 'Encode' to convert text or images to Base64 format.",
        "Select 'Decode' to convert Base64 strings back to plain text.",
        "Drag and drop an image onto the input area to encode it instantly.",
        "Max image file size: 5MB. Supported formats: PNG, JPEG, GIF, WebP.",
        "Click 'Copy' to copy the result or use the 'Upload Image' button.",
      ]}
    >
      <Base64Tool />
    </ToolLayout>
  );
}
