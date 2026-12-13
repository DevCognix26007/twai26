import { Cursor } from "@/components/marketing/Cursor";
import { Footer } from "@/components/marketing/Footer";
import { Intro } from "@/components/marketing/Intro";
import { INTRO_SCRIPT, REVEAL_SCRIPT } from "@/components/marketing/intro-script";
import { Nav } from "@/components/marketing/Nav";
import { MarketingProviders } from "@/components/marketing/Providers";
import { RevealObserver } from "@/components/marketing/RevealObserver";

/**
 * Public site shell. `.mk` scopes the fixed Ink / Bone / Signal palette and Geist type,
 * independent of the product's theme toggle. Native scrolling (no scroll hijacking).
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mk relative min-h-dvh overflow-x-clip">
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <MarketingProviders>
        <Intro />
        <Cursor />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </MarketingProviders>
      <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
    </div>
  );
}
