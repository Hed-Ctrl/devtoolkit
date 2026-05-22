// src/app/tools/css-gradient/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import CssGradient from "@/components/tools/CssGradient";

export const metadata: Metadata = {
  title: "CSS Gradient Generator — Free Online Gradient Builder",
  description:
    "Create beautiful CSS gradients visually. Supports linear and radial gradients with multiple color stops. Copy the generated CSS code instantly. Free online tool.",
};

export default function CssGradientPage() {
  return (
    <ToolLayout
      title="CSS Gradient Generator"
      description="Design CSS gradients visually and copy the code. Supports linear and radial gradients with up to 3 color stops and adjustable positions."
      usageTips={[
        "Choose between 'Linear' (directional) and 'Radial' (circular) gradient types.",
        "For linear gradients, adjust the angle slider to change direction.",
        "Pick colors using the color swatches or type hex codes directly.",
        "Adjust each color's position percentage to control where the transition happens.",
        "Leave Color 3 empty for a simple 2-color gradient.",
        "Click 'Copy' to copy the CSS code and paste it directly into your stylesheet.",
      ]}
    >
      <CssGradient />
    </ToolLayout>
  );
}
