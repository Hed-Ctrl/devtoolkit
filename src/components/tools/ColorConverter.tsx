// src/components/tools/ColorConverter.tsx
"use client";

import { useState, useEffect } from "react";
import { copyToClipboard } from "@/lib/utils";

interface ColorValues {
  hex: string;
  rgb: string;
  hsl: string;
  hsv: string;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0;
  const d = max - min;
  const s = max === 0 ? 0 : d / max;
  const v = max;
  if (max !== min) {
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), v: Math.round(v * 100) };
}

function computeAll(hexInput: string): ColorValues | null {
  const rgb = hexToRgb(hexInput);
  if (!rgb) return null;
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
  return {
    hex: rgbToHex(rgb.r, rgb.g, rgb.b),
    rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    hsv: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`,
  };
}

export default function ColorConverter() {
  const [hexInput, setHexInput] = useState("#58a6ff");
  const [color, setColor] = useState<ColorValues | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const c = computeAll(hexInput);
    if (c) {
      setColor(c);
      setError("");
    } else {
      setError("Invalid hex color");
      setColor(null);
    }
  }, [hexInput]);

  return (
    <div className="space-y-4">
      <div className="flex gap-4 flex-wrap items-start">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={color?.hex || "#000000"}
            onChange={(e) => setHexInput(e.target.value)}
            className="w-10 h-10 rounded-md border border-[var(--color-border)] cursor-pointer"
          />
          <input
            type="text"
            value={hexInput}
            onChange={(e) => setHexInput(e.target.value)}
            placeholder="#000000"
            className="w-28 px-3 py-2 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>

        {color && (
          <div
            className="w-24 h-10 rounded-md border border-[var(--color-border)]"
            style={{ backgroundColor: color.hex }}
          />
        )}
      </div>

      {error && <p className="text-sm text-[var(--color-warning)]">{error}</p>}

      {color && (
        <div className="space-y-3">
          {[
            { label: "HEX", value: color.hex },
            { label: "RGB", value: color.rgb },
            { label: "HSL", value: color.hsl },
            { label: "HSV", value: color.hsv },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center gap-3 p-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
              <span className="text-xs font-semibold w-10 text-[var(--color-text-secondary)]">{label}</span>
              <code className="flex-1 text-sm font-mono text-[var(--color-text)]">{value}</code>
              <button
                onClick={() => copyToClipboard(value)}
                className="text-xs text-[var(--color-accent)] hover:underline shrink-0"
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
