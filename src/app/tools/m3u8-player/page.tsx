// src/app/tools/m3u8-player/page.tsx
import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import M3u8Player from "@/components/tools/M3u8Player";

export const metadata: Metadata = {
  title: "M3U8 Player — Free Online HLS Stream Player",
  description:
    "Play HLS video streams (.m3u8) online for free. Built-in sample videos, play history, and keyboard shortcuts. No license required — uses open-source HLS.js.",
};

export default function M3u8PlayerPage() {
  return (
    <ToolLayout
      title="M3U8 Player"
      description="Play HLS video streams directly in your browser. Paste any .m3u8 URL to start playback, or try one of the built-in sample streams."
      usageTips={[
        "Paste a .m3u8 URL in the input field and click 'Play' to start streaming.",
        "Try one of the sample streams to see the player in action.",
        "The player supports HLS (HTTP Live Streaming) via the open-source HLS.js library.",
        "Use keyboard shortcuts: Space to play/pause, Arrow keys to seek, M to mute.",
        "Previously played URLs are saved in the Play History section for quick access.",
        "If autoplay is blocked, click the play button on the video player manually.",
      ]}
    >
      <M3u8Player />
    </ToolLayout>
  );
}
