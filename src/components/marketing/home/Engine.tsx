"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/components/ui/cn";
import { ENGINE_STEPS } from "@/components/home/content";
import { stepAt } from "@/lib/marketing/noise";
import { TextLink } from "../Buttons";
import { EASE, IndexLabel, MaskLines, Rise, Rule } from "../motion";
import { OrderFlow } from "../OrderFlow";

/** Short stage words for the giant roll (the step titles, "Paper trading" trimmed to its stage). */
const STAGE = ["Research", "Paper", "Live"];

function StepBody({ i }: { i: number }) {
  const s = ENGINE_STEPS[i]!;
  return (
    <>
      <p className="mk-label mk-muted">
        {s.index} / {s.title}
      </p>
      <h3 className="mt-5 text-[clamp(26px,2.2vw,32px)] font-medium leading-[1.1] tracking-[-0.03em]">{s.kicker}</h3>
      <p className="mk-body mk-muted mt-5">{s.body}</p>
      <ul className="mt-8 border-t border-[rgb(10_11_15/0.12)]">
        {s.points.map((p) => (
          <li key={p} className="flex gap-4 border-b border-[rgb(10_11_15/0.12)] py-3.5 text-[15px]">
            <span aria-hidden className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-ink" />
            {p}
          </li>
        ))}
      </ul>
      <TextLink href={s.href} className="mt-8">
        {`Open ${s.title === "Live execution" ? "broker settings" : s.title.toLowerCase()}`}
      </TextLink>
    </>
  );
}

/**
 * Engine: on lg+ a pinned stage. A huge stage word rolls Research, Paper, Live through a
 * mask as the scroll passes three steps; the right column swaps in that step's copy.
 * Below lg the three steps stack. Then the order flow.
 */
export function Engine() {
  const pin = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: pin, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(stepAt(p, 3)));

  return (
    <section aria-label="The engine" className="mk-light">
      {/* Mobile, tablet and reduced motion: the heading sits above the stacked steps. */}
      <div className="mk-wrap pt-[clamp(104px,11vw,208px)] lg:hidden motion-reduce:lg:block">
        <IndexLabel index="03">The engine</IndexLabel>
        <MaskLines lines={["From idea to order", "on one engine."]} className="mk-display mk-h2 mt-8" />
      </div>

      {/* Desktop: pinned three-step stage. Heading, stage word and step copy share every frame. */}
      <div ref={pin} className="relative hidden h-[195svh] lg:block motion-reduce:lg:hidden">
        <div className="sticky top-0 flex h-[100svh] items-center pb-[clamp(24px,4vh,48px)] pt-[clamp(88px,11vh,120px)]">
          <div className="mk-wrap mk-grid w-full items-center">
            <div className="col-span-7">
              <IndexLabel index="03">The engine</IndexLabel>
              <MaskLines lines={["From idea to order", "on one engine."]} className="mk-display mt-6 text-[clamp(2.5rem,0.8rem+3.6vw,5rem)]" />
              <div className="mt-[clamp(28px,5vh,56px)] flex items-center gap-6">
                {STAGE.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    tabIndex={-1}
                    aria-hidden
                    onClick={() => {
                      const el = pin.current;
                      if (!el) return;
                      const top = el.getBoundingClientRect().top + window.scrollY;
                      window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / 3, behavior: "smooth" });
                    }}
                    className="flex w-16 flex-col gap-2 text-left"
                  >
                    <span className={cn("mk-label transition-colors duration-500", i === step ? "text-ink" : "text-[rgb(10_11_15/0.68)]")}>0{i + 1}</span>
                    <span className="relative block h-px w-full bg-[rgb(10_11_15/0.14)]">
                      <span className={cn("absolute inset-0 origin-left bg-signal transition-transform duration-700 ease-out-expo", i === step ? "scale-x-100" : "scale-x-0")} />
                    </span>
                  </button>
                ))}
              </div>
              <div className="relative mt-6 h-[clamp(96px,min(9vw,17vh),180px)] overflow-hidden" aria-live="off">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.p
                    key={step}
                    aria-hidden
                    className="absolute inset-x-0 top-0 text-[clamp(88px,min(8.6vw,16.4vh),172px)] font-medium leading-[0.92] tracking-[-0.055em]"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.85, ease: EASE }}
                  >
                    {STAGE[step]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
            <div className="col-span-5 col-start-8 min-h-[440px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <StepBody i={step} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile, tablet and reduced motion: three stacked blocks. */}
      <div className="mk-wrap mt-16 lg:hidden motion-reduce:lg:block">
        {ENGINE_STEPS.map((s, i) => (
          <div key={s.id} className="mk-grid gap-y-6 py-12 first:pt-0">
            <Rule className="col-span-12 mb-6" />
            <p className="col-span-12 text-[clamp(64px,16vw,140px)] font-medium leading-[0.9] tracking-[-0.055em] lg:col-span-6">{STAGE[i]}</p>
            <Rise className="col-span-12 lg:col-span-5 lg:col-start-8">
              <StepBody i={i} />
            </Rise>
          </div>
        ))}
      </div>

      <div className="mk-wrap pb-[clamp(104px,11vw,208px)] pt-[clamp(72px,8vw,140px)]">
        <OrderFlow />
      </div>
    </section>
  );
}
