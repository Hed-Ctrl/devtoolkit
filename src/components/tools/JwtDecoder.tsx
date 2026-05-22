// src/components/tools/JwtDecoder.tsx
"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

interface JwtPayload {
  [key: string]: unknown;
  iat?: number;
  exp?: number;
  nbf?: number;
}

function decodeJwt(token: string): { header: JwtPayload; payload: JwtPayload; signature: string } | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(atob(parts[0].replace(/-/g, "+").replace(/_/g, "/")));
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return { header, payload, signature: parts[2] };
  } catch {
    return null;
  }
}

function formatExpiry(payload: JwtPayload): { text: string; expired: boolean; never: boolean } {
  if (payload.exp) {
    const expDate = new Date(payload.exp * 1000);
    const now = Date.now();
    const expired = expDate.getTime() < now;
    const relative = expired ? "Expired" : "Expires";
    const diff = Math.abs(expDate.getTime() - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    return { text: `${relative}: ${expDate.toISOString().replace("T", " ").slice(0, 19)} (${days}d ${hours}h from now)`, expired, never: false };
  }
  return { text: "No expiration (token never expires)", expired: false, never: true };
}

export default function JwtDecoder() {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<{ header: JwtPayload; payload: JwtPayload; signature: string } | null>(null);
  const [error, setError] = useState("");

  const decode = useCallback(() => {
    setError("");
    const result = decodeJwt(token.trim());
    if (!result) {
      setError("Invalid JWT token. Expected format: header.payload.signature");
      setDecoded(null);
      return;
    }
    setDecoded(result);
  }, [token]);

  const expiry = decoded ? formatExpiry(decoded.payload) : null;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Paste JWT token here (eyJhbGciOi...) "
          className="flex-1 px-3 py-2 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
        />
        <button onClick={decode} className="px-3 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          Decode
        </button>
      </div>

      {error && <p className="text-sm text-[var(--color-warning)]">{error}</p>}

      {decoded && (
        <div className="space-y-4">
          {expiry && (
            <div className={`p-3 rounded-md text-sm font-semibold ${
              expiry.expired ? "bg-[var(--color-warning)]/20 text-[var(--color-warning)]" :
              expiry.never ? "bg-[var(--color-success)]/20 text-[var(--color-success)]" :
              "bg-[var(--color-success)]/20 text-[var(--color-success)]"
            }`}>
              {expiry.text}
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">Header</h3>
              <button onClick={() => copyToClipboard(JSON.stringify(decoded.header, null, 2))} className="text-xs text-[var(--color-accent)] hover:underline">Copy</button>
            </div>
            <pre className="p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] overflow-x-auto">
              {JSON.stringify(decoded.header, null, 2)}
            </pre>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">Payload</h3>
              <button onClick={() => copyToClipboard(JSON.stringify(decoded.payload, null, 2))} className="text-xs text-[var(--color-accent)] hover:underline">Copy</button>
            </div>
            <pre className="p-3 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] overflow-x-auto max-h-64 overflow-y-auto">
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[var(--color-text-secondary)] mb-1 uppercase tracking-wide">Signature (Base64url)</h3>
            <pre className="p-3 text-xs font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] overflow-x-auto break-all text-[var(--color-text-secondary)]">
              {decoded.signature}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
