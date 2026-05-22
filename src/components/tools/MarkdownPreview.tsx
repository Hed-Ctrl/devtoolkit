// src/components/tools/MarkdownPreview.tsx
"use client";

import { useState, useEffect } from "react";
import { marked } from "marked";
import { copyToClipboard } from "@/lib/utils";

marked.setOptions({ breaks: true, gfm: true });

const DEFAULT_MD = `# Markdown Preview

## Features

- **Bold** and *italic* text
- [Links](https://example.com)
- \`inline code\`
- Code blocks with syntax

\`\`\`javascript
function hello() {
  console.log("Hello, world!");
}
\`\`\`

## Blockquote

> This is a blockquote with **markdown** inside.

## Table

| Name  | Value |
|-------|-------|
| Alice | 100   |
| Bob   | 200   |

## Task List

- [x] Write code
- [ ] Write tests
- [ ] Deploy

---

Start typing or paste your Markdown on the left.
`;

export default function MarkdownPreview() {
  const [input, setInput] = useState(DEFAULT_MD);
  const [html, setHtml] = useState("");

  useEffect(() => {
    const result = marked.parse(input);
    if (typeof result === "string") {
      setHtml(result);
    } else {
      result.then((s) => setHtml(s));
    }
  }, [input]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => copyToClipboard(html)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]">
          Copy HTML
        </button>
        <button
          onClick={() => {
            const blob = new Blob([html], { type: "text/html" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "preview.html";
            a.click();
            URL.revokeObjectURL(url);
          }}
          className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]"
        >
          Download HTML
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Markdown
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="w-full h-[500px] p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)] resize-y"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Preview
          </label>
          <div
            className="w-full h-[500px] p-4 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] overflow-y-auto prose prose-sm max-w-none text-[var(--color-text)]"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
}
