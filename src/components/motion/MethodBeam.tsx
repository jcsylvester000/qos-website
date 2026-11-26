/**
 * Animated beam linking Discover → Apply → Assure: a static line with light pulses travelling along it.
 * Pure SVG (animateMotion). Pulses are hidden for reduced motion via .beam-dot.
 */
// Node x-positions sit over the centres of the three method cards (1/6, 1/2, 5/6 of the width).
const path = "M 160 40 C 280 10 360 70 480 40 S 680 10 800 40";

export function MethodBeam({ onRed = false }: { onRed?: boolean }) {
  const line = onRed ? "stroke-on-deep/35" : "stroke-brand/25";
  const dot = onRed ? "fill-on-deep" : "fill-brand";
  return (
    <svg aria-hidden viewBox="0 0 960 80" className="hidden h-auto w-full md:block">
      <path d={path} className={line} strokeWidth="6" fill="none" strokeLinecap="round" />
      {[0, 1.2, 2.4].map((begin) => (
        <circle key={begin} r="7" className={`beam-dot ${dot}`}>
          <animateMotion dur="3.6s" begin={`${begin}s`} repeatCount="indefinite" path={path} />
        </circle>
      ))}
      {[160, 480, 800].map((x) => (
        <circle key={x} cx={x} cy="40" r="16" className={onRed ? "fill-on-deep" : "fill-brand"} />
      ))}
    </svg>
  );
}
