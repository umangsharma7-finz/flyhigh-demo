import type { ReactNode } from "react";

/*
 * Flat service illustrations, drawn for this project.
 * All share a 160x90 viewBox on a light-blue box; motion lives in globals.css (.fh-*).
 * Motif and the colours C are reused by AboutIllustrations.
 */

/** Tokens from globals.css, so the drawings have a night version in dark mode. */
export const C = {
  navy: "var(--color-art-navy)",
  deep: "var(--color-art-deep)",
  blue: "var(--color-art-blue)",
  wash: "var(--color-art-sky)",
  pale: "var(--color-art-pale)",
  line: "var(--color-art-line)",
  tan: "var(--color-art-tan)",
  white: "var(--color-art-white)",
};

export function Motif({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className="motif block aspect-video w-full overflow-hidden rounded-xl bg-art-sky"
    >
      {children}
    </svg>
  );
}

/** A wave strip 40 units per crest pair, wide enough to slide 40 units seamlessly. */
function wavePath(y: number, amp: number) {
  let d = `M-40 ${y}`;
  for (let x = -40; x < 200; x += 20) d += ` q5 ${-amp} 10 0 q5 ${amp} 10 0`;
  return `${d} L200 90 L-40 90 Z`;
}

function Cloud({ x, y }: { x: number; y: number }) {
  return (
    <g fill={C.white}>
      <rect x={x} y={y} width={22} height={7} rx={3.5} />
      <circle cx={x + 9} cy={y + 1} r={5} />
      <circle cx={x + 15} cy={y + 2} r={3.5} />
    </g>
  );
}

export function PlaneIllustration() {
  return (
    <Motif>
      {/* clouds repeat every 160 units so the drift loops cleanly */}
      <g className="fh-clouds" opacity={0.9}>
        {[0, 160].map((o) => (
          <g key={o}>
            <Cloud x={o + 14} y={16} />
            <Cloud x={o + 98} y={68} />
            <Cloud x={o + 130} y={22} />
          </g>
        ))}
      </g>
      {/* dashed trail, drawn right-to-left so it flows away from the plane */}
      <path
        className="fh-trail"
        d="M50 47 H4"
        stroke={C.white}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray="8 5"
      />
      <g className="fh-bob">
        <path d="M84 42 L91 42 L84 31 L79 31 Z" fill={C.blue} />
        <path d="M54 42 L47 28 L55 28 L64 42 Z" fill={C.deep} />
        <path d="M52 42 H107 C115 42 121 44.5 123 47 C121 49.5 115 52 107 52 H52 Z" fill={C.white} />
        <rect x={52} y={48.5} width={56} height={1.6} fill={C.tan} />
        {[92, 97, 102, 107].map((cx) => (
          <circle key={cx} cx={cx} cy={45.5} r={1.1} fill={C.navy} />
        ))}
        <path d="M115 44.5 L119 44.5 L121 46.5 L115 46.5 Z" fill={C.navy} />
        <path d="M76 48 L92 48 L80 65 L71 65 Z" fill={C.deep} />
        <path d="M49 46 L58 46 L56 50 L48 50 Z" fill={C.blue} />
      </g>
    </Motif>
  );
}

export function ShipIllustration() {
  const boxes = [
    { x: 64, fill: C.deep },
    { x: 78, fill: C.tan },
    { x: 92, fill: C.blue },
    { x: 106, fill: C.deep },
  ];
  return (
    <Motif>
      <circle cx={130} cy={22} r={8} fill={C.white} opacity={0.8} />
      <path className="fh-wave-slow" d={wavePath(60, 2.5)} fill={C.pale} />
      <g className="fh-bob">
        <rect x={46} y={30} width={14} height={20} rx={1} fill={C.white} />
        <rect x={48} y={33} width={10} height={3} fill={C.navy} />
        <rect x={51} y={24} width={4} height={6} fill={C.navy} />
        {boxes.map((b) => (
          <rect key={b.x} x={b.x} y={40} width={13} height={10} fill={b.fill} />
        ))}
        <rect x={71} y={31} width={13} height={9} fill={C.white} />
        <rect x={85} y={31} width={13} height={9} fill={C.tan} />
        <path d="M38 50 H126 L117 66 H48 Z" fill={C.navy} />
        <rect x={42} y={53} width={81} height={2} fill={C.tan} />
      </g>
      <path className="fh-wave" d={wavePath(64, 3)} fill={C.blue} />
    </Motif>
  );
}

export function CustomsIllustration() {
  return (
    <Motif>
      <rect x={0} y={76} width={160} height={14} fill={C.pale} />
      {/* document */}
      <g transform="rotate(-4 52 44)">
        <rect x={28} y={12} width={48} height={62} rx={3} fill={C.white} />
        <rect x={35} y={20} width={26} height={4} rx={1} fill={C.navy} />
        {[30, 36, 42, 48].map((y) => (
          <rect key={y} x={35} y={y} width={y === 48 ? 20 : 34} height={2.5} rx={1} fill={C.line} />
        ))}
      </g>
      <g className="fh-stamp">
        <circle cx={62} cy={60} r={11} fill="none" stroke={C.tan} strokeWidth={2.5} />
        <path d="M56.5 60 L60.5 64 L67.5 56" fill="none" stroke={C.tan} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* barrier gate */}
      <rect x={98} y={46} width={8} height={30} rx={1} fill={C.navy} />
      <g className="fh-gate">
        <rect x={102} y={44} width={52} height={6} rx={2} fill={C.white} />
        {[110, 124, 138].map((x) => (
          <rect key={x} x={x} y={44} width={7} height={6} fill={C.deep} />
        ))}
      </g>
      <circle cx={102} cy={47} r={3} fill={C.tan} />
    </Motif>
  );
}

function Box({ x, y, w = 16, h = 14, className }: { x: number; y: number; w?: number; h?: number; className?: string }) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height={h} rx={1} fill={C.tan} />
      <rect x={x + w / 2 - 1.5} y={y} width={3} height={h} fill="#D8C29A" />
    </g>
  );
}

export function WarehouseIllustration() {
  return (
    <Motif>
      <rect x={0} y={82} width={160} height={8} fill={C.pale} />
      {/* racking */}
      <rect x={28} y={14} width={4} height={68} fill={C.navy} />
      <rect x={128} y={14} width={4} height={68} fill={C.navy} />
      <rect x={28} y={40} width={104} height={3} fill={C.deep} />
      <rect x={28} y={68} width={104} height={3} fill={C.deep} />
      {/* boxes already stored */}
      <Box x={38} y={26} />
      <Box x={56} y={30} w={12} h={10} />
      <Box x={36} y={54} w={20} />
      <Box x={102} y={54} />
      {/* boxes dropping in */}
      <Box x={96} y={26} className="fh-drop" />
      <Box x={62} y={54} w={18} className="fh-drop fh-late" />
      <rect x={84} y={57} width={14} height={11} rx={1} fill={C.white} />
    </Motif>
  );
}

export function CarnetIllustration() {
  return (
    <Motif>
      <rect x={0} y={78} width={160} height={12} fill={C.pale} />
      {/* briefcase */}
      <g className="fh-bob">
        <path d="M52 34 V28 a3 3 0 0 1 3 -3 H71 a3 3 0 0 1 3 3 V34" fill="none" stroke={C.navy} strokeWidth={3} />
        <rect x={30} y={34} width={66} height={42} rx={5} fill={C.navy} />
        <rect x={30} y={50} width={66} height={4} fill={C.deep} />
        <rect x={59} y={48} width={8} height={8} rx={1.5} fill={C.tan} />
      </g>
      {/* passport / carnet */}
      <g transform="rotate(8 116 50)">
        <rect x={100} y={26} width={34} height={46} rx={3} fill={C.deep} />
        <circle cx={117} cy={44} r={7} fill="none" stroke={C.tan} strokeWidth={1.8} />
        <path d="M110 44 H124 M117 37 V51" stroke={C.tan} strokeWidth={1.2} />
        <rect x={107} y={58} width={20} height={2.5} rx={1} fill={C.tan} />
        <rect x={110} y={63} width={14} height={2} rx={1} fill={C.tan} opacity={0.7} />
      </g>
      <g className="fh-stamp fh-late">
        <circle cx={136} cy={30} r={8} fill={C.white} stroke={C.tan} strokeWidth={2} />
        <path d="M132.5 30 L135 32.5 L139.5 27.5" fill="none" stroke={C.tan} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Motif>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g className="fh-spin">
      <circle cx={cx} cy={68} r={5.5} fill={C.navy} />
      <circle cx={cx} cy={68} r={2.2} fill={C.line} />
      <rect x={cx - 0.6} y={63} width={1.2} height={3} fill={C.line} />
    </g>
  );
}

export function TruckIllustration() {
  return (
    <Motif>
      <rect x={0} y={72} width={160} height={18} fill={C.navy} />
      {/* road dashes, drawn right-to-left so they stream backwards */}
      <path
        className="fh-trail"
        d="M170 81 H-10"
        stroke={C.white}
        strokeWidth={1.6}
        strokeDasharray="8 5"
        opacity={0.8}
      />
      <g className="fh-roll">
        <rect x={34} y={34} width={66} height={30} rx={2} fill={C.white} />
        <rect x={34} y={56} width={66} height={3} fill={C.deep} />
        <rect x={40} y={40} width={20} height={4} rx={1} fill={C.tan} />
        <path d="M102 42 H116 L126 52 V64 H102 Z" fill={C.deep} />
        <path d="M106 45 H115 L121 52 H106 Z" fill={C.pale} />
        <rect x={98} y={62} width={30} height={3} fill={C.navy} />
        <Wheel cx={48} />
        <Wheel cx={84} />
        <Wheel cx={116} />
      </g>
    </Motif>
  );
}

/** The drawing of each service, by slug (homepage and /services). */
export const serviceIllustrations: Record<string, ReactNode> = {
  air: <PlaneIllustration />,
  sea: <ShipIllustration />,
  customs: <CustomsIllustration />,
  warehouse: <WarehouseIllustration />,
  carnet: <CarnetIllustration />,
  road: <TruckIllustration />,
};
