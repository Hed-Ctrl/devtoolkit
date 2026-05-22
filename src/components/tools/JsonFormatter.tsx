// src/components/tools/JsonFormatter.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard, downloadText } from "@/lib/utils";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const format = useCallback(() => {
    setError("");
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  }, [input]);

  const compress = useCallback(() => {
    setError("");
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  }, [input]);

  const validate = useCallback(() => {
    try {
      JSON.parse(input);
      setError("");
      setOutput("✓ Valid JSON");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  }, [input]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <button onClick={format} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90 transition-opacity">Format</button>
        <button onClick={compress} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]">Compress</button>
        <button onClick={validate} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]">Validate</button>
        <button onClick={() => copyToClipboard(output)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] ml-auto">Copy</button>
        <button onClick={() => downloadText("formatted.json", output)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]">Download</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Input
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"hello": "world"}'
            spellCheck={false}
            className="w-full h-80 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Output
          </label>
          <textarea
            value={output}
            readOnly
            placeholder="Formatted JSON appears here..."
            className="w-full h-80 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] resize-y"
          />
          {error && <p className="text-sm text-[var(--color-warning)] mt-1">Error: {error}</p>}
        </div>
      </div>
    </div>
  );
}
