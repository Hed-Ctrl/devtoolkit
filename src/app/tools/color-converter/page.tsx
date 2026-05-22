// src/app/tools/color-converter/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import ColorConverter from "@/components/tools/ColorConverter";

export const metadata: Metadata = {
  title: "Color Converter — HEX, RGB, HSL, HSV Free Online Color Tool",
  description:
    "Convert colors between HEX, RGB, HSL, and HSV formats. Built-in color picker with live preview. Free online color converter for developers and designers.",
};

export default function ColorConverterPage() {
  return (
    <ToolLayout
      title="Color Converter"
      description="Convert colors between HEX, RGB, HSL, and HSV formats instantly. Use the color picker or type a hex value to see all formats at once."
      usageTips={[
        "Use the color picker to select any color visually, or type a hex code directly.",
        "All four formats (HEX, RGB, HSL, HSV) update in real-time as you change the color.",
        "Click 'Copy' next to any format to copy it to your clipboard.",
        "The color swatch shows a live preview of the selected color.",
        "Supports 3-digit (#abc) and 6-digit (#aabbcc) hex formats.",
      ]}
    >
      <ColorConverter />
    </ToolLayout>
  );
}
