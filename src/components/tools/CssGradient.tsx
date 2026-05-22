// src/components/tools/CssGradient.tsx
"use client";

import { useState } from "react";
import { copyToClipboard } from "@/lib/utils";

export default function CssGradient() {
  const [type, setType] = useState<"linear" | "radial">("linear");
  const [angle, setAngle] = useState(90);
  const [color1, setColor1] = useState("#58a6ff");
  const [color2, setColor2] = useState("#3fb950");
  const [color3, setColor3] = useState("");
  const [position1, setPosition1] = useState(0);
  const [position2, setPosition2] = useState(100);

  const stops = [
    { color: color1, pos: position1 },
    { color: color2, pos: position2 },
    ...(color3 ? [{ color: color3, pos: 50 }] : []),
  ]
    .sort((a, b) => a.pos - b.pos)
    .map((s) => `${s.color} ${s.pos}%`)
    .join(", ");

  const cssCode =
    type === "linear"
      ? `background: linear-gradient(${angle}deg, ${stops});`
      : `background: radial-gradient(circle, ${stops});`;

  const gradientStyle =
    type === "linear"
      ? { background: `linear-gradient(${angle}deg, ${stops})` }
      : { background: `radial-gradient(circle, ${stops})` };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setType("linear")}
          className={`px-3 py-1.5 text-sm rounded-md ${type === "linear" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Linear
        </button>
        <button
          onClick={() => setType("radial")}
          className={`px-3 py-1.5 text-sm rounded-md ${type === "radial" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Radial
        </button>
        {type === "linear" && (
          <label className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)]">
            Angle:
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-20"
            />
            <span className="text-xs font-mono w-8">{angle}°</span>
          </label>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-[var(--color-text-secondary)]">Color 1</label>
          <div className="flex gap-2 items-center">
            <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="w-8 h-8 rounded cursor-pointer" />
            <input
              type="text"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              className="flex-1 px-2 py-1 text-xs font-mono rounded border border-[var(--color-border)] bg-[var(--color-bg)]"
            />
          </div>
          <label className="flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
            Pos: <input type="number" min={0} max={100} value={position1} onChange={(e) => setPosition1(Number(e.target.value))} className="w-12 px-1 py-0.5 text-xs rounded border border-[var(--color-border)] bg-[var(--color-bg)]" />%
          </label>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-[var(--color-text-secondary)]">Color 2</label>
          <div className="flex gap-2 items-center">
            <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="w-8 h-8 rounded cursor-pointer" />
            <input
              type="text"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              className="flex-1 px-2 py-1 text-xs font-mono rounded border border-[var(--color-border)] bg-[var(--color-bg)]"
            />
          </div>
          <label className="flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
            Pos: <input type="number" min={0} max={100} value={position2} onChange={(e) => setPosition2(Number(e.target.value))} className="w-12 px-1 py-0.5 text-xs rounded border border-[var(--color-border)] bg-[var(--color-bg)]" />%
          </label>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-[var(--color-text-secondary)]">Color 3 (optional)</label>
          <div className="flex gap-2 items-center">
            <input type="color" value={color3 || "#000000"} onChange={(e) => setColor3(e.target.value)} className="w-8 h-8 rounded cursor-pointer" />
            <input
              type="text"
              value={color3}
              onChange={(e) => setColor3(e.target.value)}
              placeholder="Leave empty for 2-color"
              className="flex-1 px-2 py-1 text-xs font-mono rounded border border-[var(--color-border)] bg-[var(--color-bg)]"
            />
          </div>
        </div>
      </div>

      <div className="h-40 rounded-lg border border-[var(--color-border)]" style={gradientStyle} />

      <div className="flex items-center gap-2">
        <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">CSS</label>
        <button onClick={() => copyToClipboard(cssCode)} className="text-xs text-[var(--color-accent)] hover:underline">Copy</button>
      </div>
      <pre className="p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] overflow-x-auto">
        {cssCode}
      </pre>
    </div>
  );
}
