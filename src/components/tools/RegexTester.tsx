// src/components/tools/RegexTester.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

const TEMPLATES: { label: string; pattern: string; flags: string }[] = [
  { label: "Email", pattern: "^[\\w.-]+@[\\w.-]+\\.\\w{2,}$", flags: "" },
  { label: "URL", pattern: "^https?://[\\w.-]+(:\\d+)?(/.*)?$", flags: "" },
  { label: "IPv4", pattern: "^((25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)\\.){3}(25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)$", flags: "" },
  { label: "Phone (US)", pattern: "^\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.]?\\d{4}$", flags: "" },
  { label: "Date (YYYY-MM-DD)", pattern: "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$", flags: "" },
  { label: "Hex Color", pattern: "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", flags: "" },
  { label: "UUID v4", pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", flags: "i" },
  { label: "Digits Only", pattern: "^\\d+$", flags: "" },
  { label: "Alphanumeric", pattern: "^[A-Za-z0-9]+$", flags: "" },
  { label: "HTML Tag", pattern: "<(\\w+)[^>]*>.*?</\\1>", flags: "" },
];

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("");
  const [replaceWith, setReplaceWith] = useState("");
  const [mode, setMode] = useState<"match" | "replace">("match");
  const [matches, setMatches] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const run = useCallback(() => {
    setError("");
    setMatches([]);
    setResult("");
    try {
      const re = new RegExp(pattern, flags);
      if (mode === "match") {
        const found = testString.match(re);
        if (found) {
          if (flags.includes("g")) {
            setMatches(found);
          } else {
            setMatches([found[0]]);
          }
        }
      } else {
        setResult(testString.replace(re, replaceWith));
      }
    } catch (e) {
      setError((e as Error).message);
    }
  }, [pattern, flags, testString, replaceWith, mode]);

  const loadTemplate = useCallback((t: (typeof TEMPLATES)[0]) => {
    setPattern(t.pattern);
    setFlags(t.flags);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="Regular expression (e.g. \d+)"
          className="flex-1 min-w-[200px] px-3 py-2 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
        />
        <input
          type="text"
          value={flags}
          onChange={(e) => setFlags(e.target.value)}
          placeholder="Flags (g, i, m)"
          className="w-24 px-3 py-2 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
        />
        <button
          onClick={() => setMode("match")}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "match" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Match
        </button>
        <button
          onClick={() => setMode("replace")}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "replace" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Replace
        </button>
        <button onClick={run} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          Test
        </button>
      </div>

      {mode === "replace" && (
        <input
          type="text"
          value={replaceWith}
          onChange={(e) => setReplaceWith(e.target.value)}
          placeholder="Replace with..."
          className="w-full px-3 py-2 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
        />
      )}

      <textarea
        value={testString}
        onChange={(e) => setTestString(e.target.value)}
        placeholder="Enter test string here..."
        spellCheck={false}
        className="w-full h-32 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
      />

      {error && <p className="text-sm text-[var(--color-warning)]">Error: {error}</p>}

      {(matches.length > 0 || result) && (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
              {mode === "match" ? `Matches (${matches.length})` : "Result"}
            </h3>
            <button onClick={() => copyToClipboard(mode === "match" ? matches.join("\n") : result)} className="text-xs text-[var(--color-accent)] hover:underline">
              Copy
            </button>
          </div>
          {mode === "match" ? (
            <div className="max-h-48 overflow-y-auto p-3 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)]">
              {matches.map((m, i) => (
                <div key={i} className="text-sm font-mono py-0.5 text-[var(--color-text)]">
                  [{i}] &quot;{m}&quot;
                </div>
              ))}
            </div>
          ) : (
            <pre className="p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] overflow-x-auto whitespace-pre-wrap">{result}</pre>
          )}
        </div>
      )}

      <details>
        <summary className="text-sm text-[var(--color-text-secondary)] cursor-pointer hover:text-[var(--color-accent)]">
          Common Patterns ({TEMPLATES.length} templates)
        </summary>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {TEMPLATES.map((t) => (
            <button
              key={t.label}
              onClick={() => loadTemplate(t)}
              className="px-2 py-1 text-xs rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] text-left truncate"
              title={t.pattern}
            >
              {t.label}
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}
