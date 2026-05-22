// src/components/tools/Base64Tool.tsx
"use client";

import { useState, useCallback, useRef, type DragEvent } from "react";
import { copyToClipboard } from "@/lib/utils";

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [dragOver, setDragOver] = useState(false);
  const [imageSrc, setImageSrc] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const process = useCallback(() => {
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        const decoded = decodeURIComponent(escape(atob(input)));
        setOutput(decoded);
        if (input.startsWith("data:image")) {
          setImageSrc(input);
        } else {
          setImageSrc("");
        }
      }
    } catch {
      setOutput("Error: Invalid input for " + mode);
    }
  }, [input, mode]);

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setInput(base64);
      setOutput(base64);
      setImageSrc(base64);
      setMode("encode");
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File too large. Max 5MB.");
        return;
      }
      handleFile(file);
    }
  }, [handleFile]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => { setMode("encode"); setImageSrc(""); }}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "encode" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Encode
        </button>
        <button
          onClick={() => { setMode("decode"); setImageSrc(""); }}
          className={`px-3 py-1.5 text-sm rounded-md ${mode === "decode" ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}
        >
          Decode
        </button>
        <button onClick={process} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          {mode === "encode" ? "Encode" : "Decode"}
        </button>
        <button onClick={() => copyToClipboard(output)} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] ml-auto">Copy</button>
        <button onClick={() => fileRef.current?.click()} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]">
          Upload Image
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }} />
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${dragOver ? "ring-2 ring-[var(--color-accent)] rounded-lg" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <div>
          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">
            Input {dragOver && "(Drop image here)"}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "Enter text or drop an image..." : "Paste Base64 string..."}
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
          {imageSrc && (
            <div className="mt-3">
              <p className="text-xs text-[var(--color-text-secondary)] mb-1">Image Preview:</p>
              <img src={imageSrc} alt="Preview" className="max-h-40 rounded border border-[var(--color-border)]" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
