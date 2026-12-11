import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
import { CursorCompanion } from "@/components/motion/CursorCompanion";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  // Mono is chrome (labels, folios), not the LCP element — swap is fine
  // and keeping it out of the preload set leaves bandwidth for Inter/Serif.
  preload: false,
});

const title = "MD. Mehadi Hassan — Computer Science, AI, Data & Technology";
const description =
  "MD. Mehadi Hassan is a Computer Science student at East West University exploring Artificial Intelligence, Data Science, software development, and technology entrepreneurship.";

/**
 * Absolute OG/Twitter URLs need a real origin. Prefer an explicit
 * NEXT_PUBLIC_SITE_URL, then Vercel's build-time VERCEL_URL, then localhost so a
 * local preview still resolves instead of emitting the invalid "http://localhost:0"
 * that Next produces when metadataBase is undefined at build time.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null);

if (process.env.NODE_ENV === "production" && siteUrl === null) {
  console.warn(
    "[metadata] NEXT_PUBLIC_SITE_URL is not set, so social cards will point at " +
      "http://localhost:3000. Set NEXT_PUBLIC_SITE_URL in the deployment environment."
  );
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title,
  description,
  keywords: [
    "MD. Mehadi Hassan",
    "Computer Science",
    "East West University",
    "Artificial Intelligence",
    "Data Science",
    "Machine Learning",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "MD. Mehadi Hassan", url: "https://github.com/MehadiHassanU" }],
  creator: "MD. Mehadi Hassan",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "MD. Mehadi Hassan",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#252525" },
  ],
};

/**
 * Sets the Night Edition before first paint so there is never a flash of
 * the wrong paper. Kept deliberately tiny and dependency-free.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("mehadi-edition");if(t==="night"){document.documentElement.dataset.theme="night";document.documentElement.style.colorScheme="dark";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSerif.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-3 focus:bg-charcoal focus:text-swiss font-body text-meta uppercase"
        >
          Skip to content
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <MotionProvider>
          <CursorCompanion />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
