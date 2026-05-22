// src/app/tools/jwt-decoder/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import JwtDecoder from "@/components/tools/JwtDecoder";

export const metadata: Metadata = {
  title: "JWT Decoder — Free Online JWT Token Decoder & Debugger",
  description:
    "Decode and inspect JWT tokens online. View header, payload, and signature. Auto-detects token expiry. All processing happens locally in your browser.",
};

export default function JwtDecoderPage() {
  return (
    <ToolLayout
      title="JWT Decoder"
      description="Paste a JWT token to decode and inspect its header, payload, and signature. All decoding happens locally — your tokens never leave your browser."
      usageTips={[
        "Paste your JWT token in the input field and click 'Decode'.",
        "The Header section shows the algorithm and token type.",
        "The Payload section shows all claims (sub, iat, exp, custom claims, etc.).",
        "The expiry banner warns you if the token has already expired.",
        "Click 'Copy' on any section to copy the formatted JSON to your clipboard.",
        "Supported formats: HS256, RS256, ES256, and all standard JWT algorithms.",
      ]}
    >
      <JwtDecoder />
    </ToolLayout>
  );
}
