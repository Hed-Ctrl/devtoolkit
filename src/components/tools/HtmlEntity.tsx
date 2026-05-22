// src/components/tools/HtmlEntity.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

function encodeEntities(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return text.replace(/[&<>"']/g, (ch) => map[ch]);
}

function decodeEntities(text: string): string {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

export default function HtmlEntity() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const process = useCallback(() => {
    try {
      setOutput(mode === "encode" ? encodeEntities(input) : decodeEntities(input));
    } catch {
      setOutput("Error: Invalid input");
    }
  }, [input, mode]);

  const preview = mode === "decode" ? output : input;

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setMode("encode")}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "encode" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Encode
        </button>
        <button
          onClick={() => setMode("decode")}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "decode" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Decode
        </button>
        <button onClick={process} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          {mode === "encode" ? "Encode" : "Decode"}
        </button>
        <button onClick={() => copyToClipboard(output)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] ml-auto">
          Copy
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Input
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "<div>Hello & World</div>" : "&lt;div&gt;Hello &amp;amp; World&lt;/div&gt;"}
            spellCheck={false}
            className="w-full h-48 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Output
          </label>
          <textarea
            value={output}
            readOnly
            placeholder="Result appears here..."
            className="w-full h-48 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] resize-y"
          />
        </div>
      </div>

      {mode === "decode" && preview && (
        <div className="p-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
          <h3 className="text-xs font-semibold text-[var(--color-text-secondary)] mb-2 uppercase tracking-wide">Rendered Preview</h3>
          <div className="text-sm text-[var(--color-text)]" dangerouslySetInnerHTML={{ __html: preview }} />
        </div>
      )}
    </div>
  );
}
