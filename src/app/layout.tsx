// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;

export const metadata: Metadata = {
  metadataBase: new URL("https://devtoolkit.pro"),
  title: {
    default: "DevToolkit — Free Online Developer Tools",
    template: "%s | DevToolkit",
  },
  description:
    "Free online developer tools for formatting, encoding, converting, and testing. 15+ tools including JSON formatter, Base64 encoder, JWT decoder, regex tester, and M3U8 player. All processing happens in your browser — no data leaves your device.",
  keywords: [
    "developer tools", "online tools", "JSON formatter", "Base64 encoder",
    "JWT decoder", "regex tester", "URL encoder", "M3U8 player",
    "markdown preview", "UUID generator", "timestamp converter",
    "color converter", "CSS gradient", "diff checker", "HTML entity",
    "lorem ipsum", "free developer tools", "online dev tools",
  ],
  authors: [{ name: "DevToolkit" }],
  creator: "DevToolkit",
  publisher: "DevToolkit",
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DevToolkit",
    title: "DevToolkit — Free Online Developer Tools",
    description:
      "Free online developer tools. 15+ tools including JSON formatter, Base64 encoder, JWT decoder, and regex tester. All processing happens in your browser.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevToolkit — Free Online Developer Tools",
    description:
      "Free online developer tools. 15+ tools including JSON formatter, Base64 encoder, JWT decoder, and regex tester.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://devtoolkit.pro",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {ADSENSE_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "DevToolkit",
                url: "https://devtoolkit.pro",
                description:
                  "Free online developer tools — JSON formatter, Base64 encoder, JWT decoder, regex tester, and more. All processing happens in your browser.",
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: "https://devtoolkit.pro/?q={search_term_string}",
                  },
                  "query-input": "required name=search_term_string",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "DevToolkit",
                url: "https://devtoolkit.pro",
                description:
                  "Free online developer tools built for speed, privacy, and simplicity.",
              },
            ]),
          }}
        />
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
