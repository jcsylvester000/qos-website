/** Flowing background lines for hero bands: one group drifting slowly (transform-only animation, decorative). */
const paths = [
  "M-50 520 C 200 420 320 640 620 520 S 1050 300 1500 420",
  "M-50 440 C 260 340 420 560 700 430 S 1100 220 1500 330",
  "M-50 600 C 240 520 460 700 760 580 S 1150 420 1500 520",
  "M-50 360 C 300 260 480 480 800 350 S 1180 160 1500 240",
  "M-50 680 C 320 610 520 760 860 650 S 1220 520 1500 600",
  "M-50 280 C 340 190 560 380 900 270 S 1260 100 1500 160",
];

export function BackgroundPaths({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      className={`bg-paths pointer-events-none absolute inset-0 h-full w-full text-on-deep/[0.13] ${className}`}
    >
      <g>
        {paths.map((d, i) => (
          <path key={i} d={d} strokeWidth={i % 2 ? 2 : 3.5} />
        ))}
      </g>
    </svg>
  );
}
