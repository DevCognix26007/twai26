import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";

/**
 * Product type: IBM Plex Sans for UI and body, Plex Mono for every number, Newsreader for
 * editorial display headlines. Loaded (and preloaded) only by the product shell and the root
 * error / not-found pages, never by the marketing site, which sets Geist. The families are
 * published as the same --font-ui / --font-mono / --font-serif variables the design tokens
 * read, so the product looks exactly as before.
 */
const sans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", weight: ["400", "500", "600"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", weight: ["400", "500"] });
const serif = Newsreader({ subsets: ["latin"], display: "swap", style: ["normal", "italic"], axes: ["opsz"] });

const CSS = `:root{--font-ui:${sans.style.fontFamily};--font-mono:${mono.style.fontFamily};--font-serif:${serif.style.fontFamily}}`;

export function ProductFonts() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
