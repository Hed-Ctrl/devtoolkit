// src/components/tools/DiffChecker.tsx
"use client";

import { useState, useCallback } from "react";

interface DiffLine {
  text: string;
  type: "same" | "added" | "removed";
}

function computeDiff(left: string, right: string): { leftLines: DiffLine[]; rightLines: DiffLine[] } {
  const leftArr = left.split("\n");
  const rightArr = right.split("\n");

  const lcs: number[][] = Array(leftArr.length + 1)
    .fill(null)
    .map(() => Array(rightArr.length + 1).fill(0));

  for (let i = 1; i <= leftArr.length; i++) {
    for (let j = 1; j <= rightArr.length; j++) {
      if (leftArr[i - 1] === rightArr[j - 1]) {
        lcs[i][j] = lcs[i - 1][j - 1] + 1;
      } else {
        lcs[i][j] = Math.max(lcs[i - 1][j], lcs[i][j - 1]);
      }
    }
  }

  const diffLeft: DiffLine[] = [];
  const diffRight: DiffLine[] = [];
  let i = leftArr.length, j = rightArr.length;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && leftArr[i - 1] === rightArr[j - 1]) {
      diffLeft.unshift({ text: leftArr[i - 1], type: "same" });
      diffRight.unshift({ text: rightArr[j - 1], type: "same" });
      i--; j--;
    } else if (j > 0 && (i === 0 || lcs[i][j - 1] >= lcs[i - 1][j])) {
      diffLeft.unshift({ text: "", type: "same" });
      diffRight.unshift({ text: rightArr[j - 1], type: "added" });
      j--;
    } else if (i > 0) {
      diffLeft.unshift({ text: leftArr[i - 1], type: "removed" });
      diffRight.unshift({ text: "", type: "same" });
      i--;
    }
  }

  return { leftLines: diffLeft, rightLines: diffRight };
}

export default function DiffChecker() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [diff, setDiff] = useState<{ leftLines: DiffLine[]; rightLines: DiffLine[] } | null>(null);

  const compare = useCallback(() => {
    setDiff(computeDiff(left, right));
  }, [left, right]);

  const changes = diff
    ? diff.leftLines.filter((l) => l.type !== "same").length + diff.rightLines.filter((l) => l.type !== "same").length
    : 0;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={compare} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          Compare
        </button>
        <button onClick={() => { setLeft(""); setRight(""); setDiff(null); }} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]">
          Clear
        </button>
        {diff && (
          <span className="ml-auto text-sm text-[var(--color-text-secondary)] self-center">
            {changes} line{changes !== 1 ? "s" : ""} changed
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Original
          </label>
          <textarea
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            placeholder="Paste original text here..."
            spellCheck={false}
            className="w-full h-64 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Modified
          </label>
          <textarea
            value={right}
            onChange={(e) => setRight(e.target.value)}
            placeholder="Paste modified text here..."
            spellCheck={false}
            className="w-full h-64 p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
          />
        </div>
      </div>

      {diff && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-[var(--color-border)] rounded-md overflow-hidden">
          <div className="overflow-x-auto">
            <div className="px-3 py-1.5 bg-[var(--color-surface)] border-b border-[var(--color-border)] text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">Original</div>
            <div className="font-mono text-xs leading-6">
              {diff.leftLines.map((line, i) => (
                <div
                  key={i}
                  className={`px-3 py-0 ${
                    line.type === "removed" ? "bg-red-500/20 text-red-400" :
                    line.type === "same" ? "text-[var(--color-text-secondary)]" : "text-transparent"
                  }`}
                >
                  {line.type === "same" ? " " : line.type === "removed" ? "-" : " "} {line.text || " "}
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <div className="px-3 py-1.5 bg-[var(--color-surface)] border-b border-[var(--color-border)] text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">Modified</div>
            <div className="font-mono text-xs leading-6">
              {diff.rightLines.map((line, i) => (
                <div
                  key={i}
                  className={`px-3 py-0 ${
                    line.type === "added" ? "bg-green-500/20 text-green-400" :
                    line.type === "same" ? "text-[var(--color-text-secondary)]" : "text-transparent"
                  }`}
                >
                  {line.type === "same" ? " " : line.type === "added" ? "+" : " "} {line.text || " "}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
