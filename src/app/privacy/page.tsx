// src/app/privacy/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — DevToolkit",
  description: "Privacy policy for DevToolkit — free online developer tools.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-[var(--color-text)]">Privacy Policy</h1>
      <p className="text-sm text-[var(--color-text-secondary)] mb-8">
        Last updated: June 2026
      </p>

      <div className="prose prose-invert max-w-none space-y-4 text-[var(--color-text-secondary)]">
        <h2 className="text-xl font-semibold text-[var(--color-text)]">1. Information We Collect</h2>
        <p>
          We do not collect personal information. All tool processing happens client-side
          in your browser. We use Google AdSense to serve advertisements, which may use
          cookies to personalize ads. Google&apos;s use of advertising cookies enables it and
          its partners to serve ads based on your visit to this site and/or other sites on
          the Internet.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-text)] mt-8">2. Third-Party Services</h2>
        <p>
          This site uses Google AdSense. Google may use cookies to serve ads based on
          prior visits to this website or other websites. You may opt out of personalized
          advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            className="text-[var(--color-accent)] underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>
          .
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-text)] mt-8">3. Cookies</h2>
        <p>
          We store only your theme preference (light/dark) in localStorage. No other data
          is stored on your device. Third-party vendors, including Google, use cookies to
          serve ads based on prior visits.
        </p>

        <h2 className="text-xl font-semibold text-[var(--color-text)] mt-8">4. Contact</h2>
        <p>
          For questions about this privacy policy, please open an issue on our GitHub
          repository.
        </p>
      </div>
    </div>
  );
}
