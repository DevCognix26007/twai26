import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

/* The product's IBM Plex / Newsreader faces load in the product shell only (app/_fonts/ProductFonts). */
/** Geist and Geist Mono set the public marketing site (scoped by .mk in the (site) layout). */
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap", weight: ["400", "500"] });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: { default: "TradingWave AI · The AI trading desk with discipline built in", template: "%s · TradingWave AI" },
  description:
    "One AI core directs eight specialist agents that research, rehearse and execute on a single engine. Real market data, paper trading by default, and your own broker when you are ready.",
  applicationName: "TradingWave AI",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F6F1" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0D" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <ToastProvider>
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
