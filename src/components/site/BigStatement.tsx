import { ScrollWords } from "@/components/motion/ScrollWords";

/** Large statement that inks in word by word as it scrolls through view. */
export function BigStatement({ text }: { text: string }) {
  return (
    <section aria-label="Statement" className="border-y border-line py-28 sm:py-36">
      <div className="container-site">
        <ScrollWords as="h2" className="display max-w-[26ch] text-display-lg" text={text} />
      </div>
    </section>
  );
}
