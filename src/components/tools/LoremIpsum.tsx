// src/components/tools/LoremIpsum.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

const WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "ut", "aliquip", "ex", "ea",
  "commodo", "consequat", "duis", "aute", "irure", "dolor", "in", "reprehenderit",
  "voluptate", "velit", "esse", "cillum", "dolore", "eu", "fugiat", "nulla",
  "pariatur", "excepteur", "sint", "occaecat", "cupidatat", "non", "proident",
  "sunt", "culpa", "qui", "officia", "deserunt", "mollit", "anim", "id", "est",
  "laborum", "perspiciatis", "unde", "omnis", "iste", "natus", "error", "sit",
  "voluptatem", "accusantium", "doloremque", "laudantium", "totam", "rem",
  "aperiam", "eaque", "ipsa", "quae", "ab", "illo", "inventore", "veritatis",
  "quasi", "architecto", "beatae", "vitae", "dicta", "sunt", "explicabo",
  "nemo", "enim", "ipsam", "voluptatem", "quia", "voluptas", "aspernatur",
  "aut", "odit", "fugit", "consequuntur", "magni", "dolores", "eos", "qui",
  "ratione", "sequi", "nesciunt", "neque", "porro", "quisquam", "est",
];

export default function LoremIpsum() {
  const [mode, setMode] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");
  const [startWithLorem, setStartWithLorem] = useState(true);

  const generate = useCallback(() => {
    let text = "";
    const wordCount = mode === "words" ? count : mode === "sentences" ? count * 8 : count * 50;

    const words: string[] = [];
    for (let i = 0; i < wordCount; i++) {
      if (startWithLorem && i < 5 && mode === "paragraphs") {
        words.push(WORDS[i]);
      } else {
        words.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
      }
    }

    if (mode === "paragraphs") {
      const paragraphs: string[] = [];
      for (let p = 0; p < count; p++) {
        const start = p * 50;
        const paraWords = words.slice(start, start + 50);
        paraWords[0] = paraWords[0].charAt(0).toUpperCase() + paraWords[0].slice(1);
        paragraphs.push(paraWords.join(" ") + ".");
      }
      text = paragraphs.join("\n\n");
    } else if (mode === "sentences") {
      const sentences: string[] = [];
      for (let s = 0; s < count; s++) {
        const start = s * 8;
        const sentWords = words.slice(start, start + 8);
        sentWords[0] = sentWords[0].charAt(0).toUpperCase() + sentWords[0].slice(1);
        sentences.push(sentWords.join(" ") + ".");
      }
      text = sentences.join(" ");
    } else {
      text = words.slice(0, count).join(" ");
    }

    setOutput(text);
  }, [mode, count, startWithLorem]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap items-center">
        <button
          onClick={() => setMode("paragraphs")}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "paragraphs" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Paragraphs
        </button>
        <button
          onClick={() => setMode("sentences")}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "sentences" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Sentences
        </button>
        <button
          onClick={() => setMode("words")}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "words" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Words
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
        {mode === "paragraphs" && (
          <label className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)]">
            <input
              type="checkbox"
              checked={startWithLorem}
              onChange={(e) => setStartWithLorem(e.target.checked)}
            />
            Start with &ldquo;Lorem ipsum&rdquo;
          </label>
        )}
        <button onClick={generate} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          Generate
        </button>
        <button onClick={() => copyToClipboard(output)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] ml-auto">
          Copy
        </button>
      </div>

      <textarea
        value={output}
        readOnly
        placeholder="Generated text appears here..."
        className="w-full h-64 p-3 text-sm rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] resize-y leading-relaxed"
      />
    </div>
  );
}
