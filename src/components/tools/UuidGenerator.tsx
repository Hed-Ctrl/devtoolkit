// src/components/tools/UuidGenerator.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

function generateV4(): string {
  return crypto.randomUUID();
}

function generateV1(): string {
  const now = Date.now();
  const uuid = "xxxxxxxx-xxxx-1xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (now + Math.random() * 16) % 16 | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
  return uuid;
}

export default function UuidGenerator() {
  const [version, setVersion] = useState<"v4" | "v1">("v4");
  const [count, setCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);

  const generate = useCallback(() => {
    const fn = version === "v4" ? generateV4 : generateV1;
    const results: string[] = [];
    for (let i = 0; i < count; i++) {
      results.push(fn());
    }
    setUuids(results);
    setHistory((prev) => [...results, ...prev].slice(0, 50));
  }, [version, count]);

  const output = uuids.join("\n");

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap items-center">
        <button
          onClick={() => setVersion("v4")}
          className={`px-3 py-1.5 text-sm rounded-md ${version === "v4" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          UUID v4 (Random)
        </button>
        <button
          onClick={() => setVersion("v1")}
          className={`px-3 py-1.5 text-sm rounded-md ${version === "v1" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          UUID v1 (Timestamp)
        </button>
        <label className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)]">
          Count:
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))}
            className="w-16 px-2 py-1 text-sm rounded-md border border-[var(--color-border)] bg-[var(--color-bg)]"
          />
        </label>
        <button onClick={generate} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          Generate
        </button>
        <button onClick={() => copyToClipboard(output)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] ml-auto">
          Copy All
        </button>
      </div>

      <textarea
        value={output}
        readOnly
        placeholder="Generated UUIDs appear here..."
        className="w-full h-48 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] resize-y"
      />

      {history.length > 0 && (
        <details>
          <summary className="text-sm text-[var(--color-text-secondary)] cursor-pointer hover:text-[var(--color-accent)]">
            History ({history.length} generated)
          </summary>
          <div className="mt-2 max-h-40 overflow-y-auto p-2 rounded border border-[var(--color-border)] bg-[var(--color-surface)]">
            {history.map((id, i) => (
              <div key={i} className="text-xs font-mono py-0.5 text-[var(--color-text-secondary)]">
                {id}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
