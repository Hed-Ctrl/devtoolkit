// src/components/tools/M3u8Player.tsx
"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Hls from "hls.js";

const SAMPLE_STREAMS = [
  { label: "Big Buck Bunny", url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" },
  { label: "Tears of Steel", url: "https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" },
  { label: "Sintel Trailer", url: "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8" },
];

const STORAGE_KEY = "m3u8-player-history";

function loadHistory(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(urls: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
}

export default function M3u8Player() {
  const [url, setUrl] = useState("");
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<string[]>(loadHistory);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  const play = useCallback(() => {
    setError("");
    const video = videoRef.current;
    if (!video || !url.trim()) return;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const trimmedUrl = url.trim();

    if (Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(trimmedUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => setError("Autoplay blocked. Click play manually."));
        setPlaying(true);
      });
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          setError(`Playback error: ${data.type} — ${data.details}`);
          setPlaying(false);
        }
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = trimmedUrl;
      video.play().catch(() => setError("Autoplay blocked. Click play manually."));
      setPlaying(true);
    } else {
      setError("HLS is not supported in this browser. Try Chrome, Firefox, or Edge.");
      return;
    }

    const newHistory = [trimmedUrl, ...history.filter((u) => u !== trimmedUrl)].slice(0, 20);
    setHistory(newHistory);
    saveHistory(newHistory);
  }, [url, history]);

  const loadSample = useCallback((streamUrl: string) => {
    setUrl(streamUrl);
    setError("");
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const video = videoRef.current;
      if (!video || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case " ":
          e.preventDefault();
          video.paused ? video.play() : video.pause();
          break;
        case "ArrowLeft":
          video.currentTime = Math.max(0, video.currentTime - 5);
          break;
        case "ArrowRight":
          video.currentTime = video.currentTime + 5;
          break;
        case "m":
          video.muted = !video.muted;
          break;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste .m3u8 URL here..."
          className="flex-1 min-w-[250px] px-3 py-2 text-sm font-mono rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:border-[var(--color-accent)]"
        />
        <button onClick={play} className="px-4 py-1.5 text-sm rounded-md bg-[var(--color-accent)] text-white hover:opacity-90">
          Play
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <span className="text-xs text-[var(--color-text-secondary)] self-center">Samples:</span>
        {SAMPLE_STREAMS.map((s) => (
          <button
            key={s.label}
            onClick={() => loadSample(s.url)}
            className="px-2 py-1 text-xs rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]"
          >
            {s.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[var(--color-warning)]/10 text-sm text-[var(--color-warning)] border border-[var(--color-warning)]/30">
          {error}
        </div>
      )}

      <div className="rounded-lg overflow-hidden border border-[var(--color-border)] bg-black aspect-video">
        <video
          ref={videoRef}
          controls
          className="w-full h-full"
          playsInline
        />
      </div>

      <details>
        <summary className="text-xs text-[var(--color-text-secondary)] cursor-pointer hover:text-[var(--color-accent)]">
          Keyboard Shortcuts
        </summary>
        <div className="mt-2 text-xs text-[var(--color-text-secondary)] space-y-1">
          <p><kbd className="px-1 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)]">Space</kbd> Play / Pause</p>
          <p><kbd className="px-1 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)]">← →</kbd> Seek backward / forward 5s</p>
          <p><kbd className="px-1 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)]">M</kbd> Mute / Unmute</p>
        </div>
      </details>

      {history.length > 0 && (
        <details>
          <summary className="text-xs text-[var(--color-text-secondary)] cursor-pointer hover:text-[var(--color-accent)]">
            Play History ({history.length})
          </summary>
          <div className="mt-2 max-h-40 overflow-y-auto space-y-1">
            {history.map((h, i) => (
              <button
                key={i}
                onClick={() => setUrl(h)}
                className="block w-full text-left px-3 py-1.5 text-xs font-mono rounded border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] truncate text-[var(--color-text-secondary)]"
              >
                {h}
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
