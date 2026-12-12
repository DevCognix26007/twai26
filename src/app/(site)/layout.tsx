import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteNav } from "@/components/home/SiteNav";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

/** Public site shell: minimal nav, inertial scroll and the editorial footer on every page. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="app-root" className="relative min-h-dvh overflow-x-clip">
      <SmoothScroll />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
