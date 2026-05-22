// src/app/tools/uuid-generator/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import UuidGenerator from "@/components/tools/UuidGenerator";

export const metadata: Metadata = {
  title: "UUID Generator — Free Online UUID v1 & v4 Generator",
  description:
    "Generate UUID v1 and v4 identifiers online. Batch generate multiple UUIDs at once with copy and history support. No sign-up required.",
};

export default function UuidGeneratorPage() {
  return (
    <ToolLayout
      title="UUID Generator"
      description="Generate RFC 4122 UUIDs. Choose between random v4 or timestamp-based v1, generate in batches, and copy results instantly."
      usageTips={[
        "Select UUID v4 for random identifiers (most common for databases and APIs).",
        "Select UUID v1 for time-based identifiers containing MAC address and timestamp.",
        "Set the count to generate multiple UUIDs at once (up to 100).",
        "Click 'Copy All' to copy all generated UUIDs to your clipboard.",
        "Previous generations are saved in the History section for quick access.",
      ]}
    >
      <UuidGenerator />
    </ToolLayout>
  );
}
