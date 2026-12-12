import { ScrollWords } from "@/components/motion/ScrollWords";

export function BigStatement({ text }: { text: string }) {
  return (
    <section aria-label="Statement" className="border-y border-line py-28 sm:py-36">
      <div className="container-site">
        <ScrollWords as="h2" className="max-w-[24ch] text-display-lg font-semibold leading-[1.08] lg:text-[4rem]" text={text} />
      </div>
    </section>
  );
}
