// src/components/AdUnit.tsx
"use client";

import { useEffect, useRef } from "react";

// Set NEXT_PUBLIC_ADSENSE_PUBLISHER_ID in .env.local to enable real ads
// Format: ca-pub-XXXXXXXXXXXXXXXX
const PUBLISHER_ID = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;

// Ad slot mappings — create these in Google AdSense dashboard
const AD_SLOTS: Record<string, string> = {
  "tool-banner": "TOOL_BANNER_SLOT_ID",
  "tool-in-content": "TOOL_IN_CONTENT_SLOT_ID",
  "blog-header": "BLOG_HEADER_SLOT_ID",
  "blog-mid-content": "BLOG_MID_CONTENT_SLOT_ID",
  "blog-footer": "BLOG_FOOTER_SLOT_ID",
  "blog-listing-banner": "BLOG_LISTING_BANNER_SLOT_ID",
  "blog-listing-footer": "BLOG_LISTING_FOOTER_SLOT_ID",
};

export default function AdUnit({ slot }: { slot: string; format?: string }) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!PUBLISHER_ID) return;
    try {
      const adsbygoogle = (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle;
      if (adsbygoogle) {
        adsbygoogle.push({});
      }
    } catch {
      // AdSense script not loaded yet — expected on first render
    }
  }, []);

  if (!PUBLISHER_ID) {
    return (
      <div className="my-8 flex items-center justify-center rounded-lg border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] min-h-[90px]">
        <span className="text-xs text-[var(--color-text-secondary)]">
          AdSense Unit — {slot}
        </span>
      </div>
    );
  }

  return (
    <div className="my-8 flex justify-center overflow-hidden">
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", maxWidth: "100%" }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={AD_SLOTS[slot] || ""}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
