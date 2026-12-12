import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { ToastProvider } from "@/components/ui/Toast";
import { DataRuntime } from "@/components/shell/DataRuntime";
import "./globals.css";

/** IBM Plex Sans for UI and body, Plex Mono for every number, Newsreader for editorial display headlines. */
const sans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-ui", display: "swap", weight: ["400", "500", "600"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "500"] });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap", style: ["normal", "italic"], axes: ["opsz"] });

export const metadata: Metadata = {
  title: { default: "TradingWave AI — The AI that trades with discipline", template: "%s · TradingWave AI" },
  description:
    "One AI core, eight specialist agents, one engine: research, paper trade and execute live through your own broker. Real market data only.",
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
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <ToastProvider>
            <DataRuntime />
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
