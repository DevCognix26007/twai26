import { cn } from "@/components/ui/cn";

const P1 = "M0 300 C 140 250, 260 220, 380 190 S 560 150, 640 120";
const P2 = "M190 0 C 230 120, 250 300, 300 460 S 330 700, 420 800";

/**
 * TWAI's brand visual: a slowly turning mesh-gradient sphere (red, pink, yellow, lime)
 * with fine plum flow lines that draw themselves in and two dots that travel along them.
 * Decorative only; pure CSS + SVG, and still under reduced motion.
 */
export function GradientOrb({ className, flow = true }: { className?: string; flow?: boolean }) {
  return (
    <div aria-hidden className={cn("orb", className)}>
      <div className="orb-swirl" />
      <div className="orb-grain" />
      <div className="orb-shade" />
      {flow ? (
        <svg className="orb-flow" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">
          <path pathLength={1} d="M60 0 C 70 120, 120 260, 90 420 S 40 700, 70 800" />
          <path pathLength={1} d={P2} />
          <path pathLength={1} d={P1} />
          <path pathLength={1} d="M0 520 C 160 470, 300 470, 400 420 S 520 300, 620 320" />
          <path pathLength={1} d="M300 0 C 360 140, 420 200, 470 300 S 520 470, 600 500" />
          <path pathLength={1} d="M120 800 C 150 650, 230 560, 360 500" />
          {[
            [90, 300],
            [270, 232],
            [430, 270],
            [380, 190],
            [102, 497],
            [356, 452],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={3.2} />
          ))}
          <circle className="orb-runner" r={4} fill="#3d1658">
            <animateMotion dur="9s" repeatCount="indefinite" path={P1} />
          </circle>
          <circle className="orb-runner" r={4} fill="#3d1658">
            <animateMotion dur="12s" begin="2s" repeatCount="indefinite" path={P2} />
          </circle>
        </svg>
      ) : null}
    </div>
  );
}
