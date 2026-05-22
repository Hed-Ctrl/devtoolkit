// src/app/tools/timestamp-converter/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import TimestampConverter from "@/components/tools/TimestampConverter";

export const metadata: Metadata = {
  title: "Unix Timestamp Converter — Free Online Epoch Converter",
  description:
    "Convert Unix timestamps to human-readable dates and vice versa. Supports seconds and milliseconds. Free online epoch converter for developers.",
};

export default function TimestampConverterPage() {
  return (
    <ToolLayout
      title="Unix Timestamp Converter"
      description="Convert between Unix timestamps (epoch time) and human-readable dates. Supports both seconds and milliseconds with instant conversion."
      usageTips={[
        "Enter a Unix timestamp (e.g. 1700000000) and click 'Convert' to see the human-readable date.",
        "Or pick a date and time to convert it to a Unix timestamp.",
        "Click 'Use Current Time' to fill in the current timestamp instantly.",
        "Timestamps over 99999999999 are auto-detected as milliseconds.",
        "Click 'Copy' next to any result to copy it to your clipboard.",
      ]}
    >
      <TimestampConverter />
    </ToolLayout>
  );
}
