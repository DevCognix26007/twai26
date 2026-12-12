import { Cursor } from "@/components/marketing/Cursor";
import { Footer } from "@/components/marketing/Footer";
import { Intro } from "@/components/marketing/Intro";
import { INTRO_SCRIPT } from "@/components/marketing/intro-script";
import { Nav } from "@/components/marketing/Nav";
import { MarketingProviders } from "@/components/marketing/Providers";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

/**
 * Public site shell. `.mk` scopes the fixed Ink / Bone / Signal palette and Geist type,
 * independent of the product's theme toggle.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mk relative min-h-dvh overflow-x-clip">
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <MarketingProviders>
        <Intro />
        <SmoothScroll />
        <Cursor />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </MarketingProviders>
    </div>
  );
}
