// src/components/tools/UrlEncoder.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

export default function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const process = useCallback(() => {
    try {
      if (mode === "encode") {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input));
      }
    } catch {
      setOutput("Error: Invalid URL-encoded string");
    }
  }, [input, mode]);

  const processBatch = useCallback(() => {
    const lines = input.split("\n");
    try {
      setOutput(
        lines
          .map((line) =>
            mode === "encode" ? encodeURIComponent(line) : decodeURIComponent(line)
          )
          .join("\n")
      );
    } catch {
      setOutput("Error: One or more lines contain invalid input");
    }
  }, [input, mode]);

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
        <button onClick={processBatch} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]">
          Batch {mode === "encode" ? "Encode" : "Decode"} (by line)
        </button>
        <button onClick={() => copyToClipboard(output)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] ml-auto">Copy</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Input
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "Enter URL or text to encode..." : "Paste URL-encoded string..."}
            spellCheck={false}
            className="w-full h-64 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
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
            className="w-full h-64 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] resize-y"
          />
        </div>
      </div>
    </div>
  );
}
