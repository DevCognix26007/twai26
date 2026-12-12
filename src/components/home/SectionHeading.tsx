import { DrawLine } from "@/components/motion/DrawLine";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { cn } from "@/components/ui/cn";

/** Numbered label + serif display heading + lead, set on an editorial grid. */
export function SectionHeading({
  id,
  eyebrow,
  index,
  title,
  lead,
  align = "left",
  className,
}: {
  id: string;
  eyebrow: string;
  index?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal y={8}>
        <p className={cn("label flex items-center gap-3", align === "center" && "justify-center")}>
          {index ? <span className="text-fg">{index}</span> : null}
          <span>{eyebrow}</span>
        </p>
      </Reveal>
      <DrawLine origin={align === "center" ? "center" : "start"} duration={1.6} className="mt-4 max-w-[46rem] bg-line" />
      <SplitText as="h2" id={id} text={title} className="display mt-6 text-display-lg"
        stagger={0.055} />
      {lead ? (
        <Reveal delay={0.15} y={12}>
          <p className={cn("mt-6 max-w-2xl text-lead text-fg-secondary", align === "center" && "mx-auto")}>{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
