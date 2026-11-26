/**
 * "The QOS line": monoline illustrations drawn in the style of the QOS logo (one continuous stroke).
 * Every scene has a single thread (red on light sections, white on red bands) that runs edge to edge,
 * with objects drawn over it. Pure SVG, no images: zero network cost, sharp at any size.
 *
 * tone="onRed"  → objects in soft white, thread in white, fills match the red band.
 * tone="onLight"→ objects in ink, thread in brand red, fills match the page.
 * draw          → the thread draws itself once on load (home hero only; skipped for reduced motion).
 */
import type { ReactNode } from "react";

export type Scene =
  | "hero"
  | "mobile-app-development"
  | "saas-development"
  | "business-automation"
  | "ai-integration"
  | "healthcare"
  | "retail"
  | "education"
  | "delivery-logistics"
  | "process"
  | "globe"
  | "pipeline";

const threads = {
  a: "M-10 268 C 80 268 110 120 210 120 S 340 250 490 200",
  b: "M-10 120 C 90 120 140 268 240 268 S 380 110 490 140",
  c: "M-10 210 C 120 210 120 70 240 70 S 360 290 490 262",
};

const scenes: Record<Scene, { thread: string; body: ReactNode; label: string; front?: ReactNode }> = {
  hero: {
    label: "A phone and a dashboard connected by a single line",
    thread: "M-10 300 C 40 300 70 262 110 255 S 170 215 230 212 L 275 180 L 315 196 L 355 140 L 395 158 L 440 104",
    body: (
      <>
        <rect x="150" y="34" width="300" height="226" rx="20" />
        <path d="M150 76 H450" />
        <circle cx="174" cy="55" r="5" /><circle cx="194" cy="55" r="5" /><circle cx="214" cy="55" r="5" />
        <path className="detail" d="M180 104 H240 M180 124 H222" />
        <rect className="detail" x="270" y="96" width="60" height="34" rx="8" />
      </>
    ),
    front: (
      <>
        <rect x="40" y="120" width="120" height="220" rx="24" />
        <path d="M84 140 H116" />
        <rect className="detail" x="58" y="166" width="84" height="40" rx="10" />
        <rect className="detail" x="58" y="218" width="84" height="40" rx="10" />
        <rect className="detail" x="70" y="290" width="60" height="24" rx="12" />
      </>
    ),
  },
  "mobile-app-development": {
    label: "Two phones and a notification",
    thread: threads.a,
    body: (
      <>
        <rect x="60" y="100" width="96" height="190" rx="20" />
        <path d="M94 118 H122" />
        <rect className="detail" x="76" y="140" width="64" height="36" rx="8" />
        <rect x="180" y="30" width="140" height="300" rx="26" />
        <path d="M228 52 H272" />
        <rect className="detail" x="200" y="82" width="100" height="54" rx="10" />
        <rect className="detail" x="200" y="150" width="100" height="54" rx="10" />
        <rect className="detail" x="210" y="270" width="80" height="30" rx="15" />
        <rect x="330" y="60" width="130" height="60" rx="18" />
        <path className="detail" d="M350 82 H436 M350 100 H404" />
      </>
    ),
  },
  "saas-development": {
    label: "A web app window with a sidebar, charts and accounts",
    thread: threads.b,
    body: (
      <>
        <rect x="50" y="40" width="380" height="250" rx="20" />
        <path d="M50 82 H430 M150 82 V290" />
        <circle cx="74" cy="61" r="5" /><circle cx="94" cy="61" r="5" /><circle cx="114" cy="61" r="5" />
        <path className="detail" d="M72 112 H126 M72 142 H120 M72 172 H126" />
        <rect className="detail" x="178" y="190" width="30" height="72" rx="6" />
        <rect className="detail" x="222" y="160" width="30" height="102" rx="6" />
        <rect className="detail" x="266" y="128" width="30" height="134" rx="6" />
        <rect className="detail" x="326" y="108" width="80" height="58" rx="12" />
        <rect className="detail" x="326" y="186" width="80" height="58" rx="12" />
      </>
    ),
  },
  "business-automation": {
    label: "Three connected steps: a document, a process and a completed check",
    thread: "M-10 178 H90 C 150 178 170 104 240 104 S 330 220 390 220 H490",
    body: (
      <>
        <rect x="36" y="128" width="108" height="100" rx="18" />
        <path className="detail" d="M62 158 H118 M62 178 H110 M62 198 H100" />
        <rect x="186" y="54" width="108" height="100" rx="18" />
        <circle className="detail" cx="240" cy="104" r="24" />
        <circle className="detail" cx="240" cy="104" r="8" />
        <rect x="336" y="170" width="108" height="100" rx="18" />
        <path d="M366 220 L384 238 L416 204" />
      </>
    ),
  },
  "ai-integration": {
    label: "A document with highlighted fields, a chat and a reviewed check",
    thread: threads.c,
    body: (
      <>
        <rect x="56" y="36" width="170" height="250" rx="16" />
        <path className="detail" d="M80 70 H200 M80 94 H170" />
        <rect className="accent" x="78" y="124" width="126" height="26" rx="7" />
        <path className="detail" d="M80 176 H200 M80 200 H160" />
        <rect className="accent" x="78" y="226" width="96" height="26" rx="7" />
        <rect x="262" y="60" width="190" height="64" rx="20" />
        <path className="detail" d="M286 84 H420 M286 102 H380" />
        <rect x="292" y="150" width="160" height="64" rx="20" />
        <path className="detail" d="M316 174 H430 M316 192 H396" />
        <circle cx="420" cy="268" r="26" />
        <path d="M408 268 L417 277 L433 260" />
      </>
    ),
  },
  healthcare: {
    label: "A calendar, a medical cross and a heartbeat line",
    thread: "M-10 236 H262 L278 196 L298 276 L318 166 L338 236 H490",
    body: (
      <>
        <rect x="46" y="66" width="180" height="200" rx="18" />
        <path d="M46 108 H226 M90 48 V84 M182 48 V84" />
        <circle className="detail" cx="88" cy="146" r="6" /><circle className="detail" cx="136" cy="146" r="6" /><circle className="detail" cx="184" cy="146" r="6" />
        <circle className="detail" cx="88" cy="190" r="6" />
        <rect className="accent" x="118" y="174" width="36" height="32" rx="8" />
        <circle className="detail" cx="184" cy="190" r="6" />
        <circle cx="388" cy="104" r="52" />
        <path d="M388 78 V130 M362 104 H414" />
      </>
    ),
  },
  retail: {
    label: "A shopping bag, a price tag and stock levels",
    thread: threads.a,
    body: (
      <>
        <rect x="64" y="110" width="160" height="180" rx="16" />
        <path d="M108 110 C 108 52 180 52 180 110" />
        <path d="M282 56 H372 L414 98 L372 140 H282 Z" />
        <circle className="detail" cx="306" cy="98" r="9" />
        <rect className="detail" x="290" y="232" width="28" height="56" rx="6" />
        <rect className="detail" x="334" y="206" width="28" height="82" rx="6" />
        <rect className="accent" x="378" y="180" width="28" height="108" rx="6" />
      </>
    ),
  },
  education: {
    label: "A laptop with a lesson, progress bar and a certificate",
    thread: threads.c,
    body: (
      <>
        <rect x="84" y="60" width="260" height="176" rx="16" />
        <path d="M54 258 H374 L356 284 H72 Z" />
        <path className="detail" d="M196 100 L236 124 L196 148 Z" />
        <rect className="detail" x="124" y="180" width="180" height="20" rx="10" />
        <path className="accent" d="M134 190 H230" />
        <rect x="372" y="64" width="86" height="112" rx="12" />
        <path className="detail" d="M390 92 H440 M390 112 H428" />
        <circle className="detail" cx="415" cy="148" r="12" />
      </>
    ),
  },
  "delivery-logistics": {
    label: "A delivery route between two map pins and a parcel",
    thread: "M-10 304 C 80 304 104 206 170 206 S 262 114 330 120 S 430 236 490 214",
    body: (
      <>
        <path d="M170 206 C 146 178 140 166 140 150 A 30 30 0 1 1 200 150 C 200 166 194 178 170 206 Z" />
        <circle className="detail" cx="170" cy="150" r="10" />
        <path d="M330 120 C 306 92 300 80 300 64 A 30 30 0 1 1 360 64 C 360 80 354 92 330 120 Z" />
        <circle className="detail" cx="330" cy="64" r="10" />
        <rect x="360" y="250" width="100" height="76" rx="10" />
        <path className="detail" d="M410 250 V290 M384 250 L396 230 H424 L436 250" />
      </>
    ),
  },
  process: {
    label: "Five steps along one line",
    thread: "M-10 200 C 20 200 30 120 60 120 S 120 250 150 250 S 210 120 240 120 S 300 250 330 250 S 390 120 420 120 S 470 190 490 190",
    body: (
      <>
        {[ [60, 120], [150, 250], [240, 120], [330, 250], [420, 120] ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="32" />
            <text x={x} y={(y ?? 0) + 9} textAnchor="middle" className="num">{i + 1}</text>
          </g>
        ))}
      </>
    ),
  },
  pipeline: {
    label: "Code passing review, tests and security checks before release",
    thread: "M-10 180 H490",
    body: (
      <>
        <rect x="20" y="130" width="90" height="100" rx="16" />
        <path className="detail" d="M42 162 L30 180 L42 198 M88 162 L100 180 L88 198" />
        <circle cx="180" cy="180" r="40" />
        <path className="detail" d="M166 180 L177 191 L196 170" />
        <circle cx="300" cy="180" r="40" />
        <path className="detail" d="M300 156 L320 164 V182 C 320 196 310 204 300 208 C 290 204 280 196 280 182 V164 Z" />
        <rect x="380" y="130" width="90" height="100" rx="16" />
        <path d="M408 182 L422 196 L444 168" />
      </>
    ),
  },
  globe: {
    label: "The Philippines and the United States connected by one line",
    thread: "M-10 280 C 40 280 70 236 110 236 C 160 236 220 70 300 80 S 360 150 380 150 S 440 90 490 80",
    body: (
      <>
        <circle cx="110" cy="236" r="44" />
        <circle className="accent-fill" cx="110" cy="236" r="10" />
        <circle cx="380" cy="150" r="44" />
        <circle className="accent-fill" cx="380" cy="150" r="10" />
        <text x="110" y="316" textAnchor="middle" className="label">Philippines</text>
        <text x="380" y="226" textAnchor="middle" className="label">United States</text>
      </>
    ),
  },
};

export function LineArt({
  scene,
  tone = "onLight",
  draw = false,
  className = "",
}: {
  scene: Scene;
  tone?: "onRed" | "onLight";
  draw?: boolean;
  className?: string;
}) {
  const s = scenes[scene];
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label={s.label}
      className={`lineart lineart-${tone} ${draw ? "lineart-draw" : ""} ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {s.front ? (
        <>
          <g className="body">{s.body}</g>
          <path className="thread" d={s.thread} pathLength={1} />
          <g className="body">{s.front}</g>
        </>
      ) : (
        <>
          <path className="thread" d={s.thread} pathLength={1} />
          <g className="body">{s.body}</g>
        </>
      )}
    </svg>
  );
}
