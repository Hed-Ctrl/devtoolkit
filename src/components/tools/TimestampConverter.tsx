// src/components/tools/TimestampConverter.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

export default function TimestampConverter() {
  const [tsInput, setTsInput] = useState(String(Math.floor(Date.now() / 1000)));
  const [dateInput, setDateInput] = useState("");
  const [tsResult, setTsResult] = useState("");
  const [dateResult, setDateResult] = useState("");
  const [error, setError] = useState("");

  const convertTsToDate = useCallback(() => {
    setError("");
    const ts = Number(tsInput);
    if (!ts || ts < 0) {
      setError("Invalid timestamp");
      return;
    }
    const ms = ts > 99999999999 ? ts : ts * 1000;
    const d = new Date(ms);
    setDateResult(d.toISOString().replace("T", " ").slice(0, 19) + " UTC");
    setDateInput(d.toISOString().slice(0, 16));
  }, [tsInput]);

  const convertDateToTs = useCallback(() => {
    setError("");
    if (!dateInput) {
      setError("Select a date");
      return;
    }
    const ts = Math.floor(new Date(dateInput).getTime() / 1000);
    setTsResult(String(ts));
    setTsInput(String(ts));
  }, [dateInput]);

  const now = useCallback(() => {
    const ts = Math.floor(Date.now() / 1000);
    setTsInput(String(ts));
    const d = new Date(ts * 1000);
    setDateResult(d.toISOString().replace("T", " ").slice(0, 19) + " UTC");
    setDateInput(d.toISOString().slice(0, 16));
    setError("");
  }, []);

  return (
    <div className="space-y-6">
      <button onClick={now} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
        Use Current Time
      </button>

      <div className="p-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
        <h3 className="text-sm font-semibold text-[var(--color-text)] mb-2">Timestamp → Human Date</h3>
        <div className="flex gap-2 flex-wrap">
          <input
            type="text"
            value={tsInput}
            onChange={(e) => setTsInput(e.target.value)}
            placeholder="e.g. 1700000000"
            className="flex-1 min-w-[200px] px-3 py-2 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
          />
          <button onClick={convertTsToDate} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
            Convert
          </button>
        </div>
        {dateResult && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm font-mono text-[var(--color-text)]">{dateResult}</span>
            <button onClick={() => copyToClipboard(dateResult)} className="text-xs text-[var(--color-accent)] hover:underline">Copy</button>
          </div>
        )}
      </div>

      <div className="p-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
        <h3 className="text-sm font-semibold text-[var(--color-text)] mb-2">Human Date → Timestamp</h3>
        <div className="flex gap-2 flex-wrap">
          <input
            type="datetime-local"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="flex-1 min-w-[200px] px-3 py-2 text-sm rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
          />
          <button onClick={convertDateToTs} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
            Convert
          </button>
        </div>
        {tsResult && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm font-mono text-[var(--color-text)]">{tsResult}</span>
            <button onClick={() => copyToClipboard(tsResult)} className="text-xs text-[var(--color-accent)] hover:underline">Copy</button>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-[var(--color-warning)]">{error}</p>}

      <details>
        <summary className="text-sm text-[var(--color-text-secondary)] cursor-pointer hover:text-[var(--color-accent)]">Quick Reference</summary>
        <div className="mt-2 text-xs font-mono space-y-1 text-[var(--color-text-secondary)]">
          <p>1 second = 1000 milliseconds</p>
          <p>Unix timestamp = seconds since 1970-01-01 00:00:00 UTC</p>
          <p>Values &gt; 99999999999 are treated as milliseconds automatically</p>
        </div>
      </details>
    </div>
  );
}
