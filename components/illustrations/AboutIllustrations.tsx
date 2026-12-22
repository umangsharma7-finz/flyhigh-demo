import { C, Motif } from "@/components/illustrations/ServiceIllustrations";

/*
 * Flat drawings for the "Why clients choose FlyHigh" cards on /about,
 * drawn for this project in the same style as the service illustrations.
 */

/** Fast worldwide delivery: a globe with a dashed route looping round it. */
export function GlobeIllustration() {
  return (
    <Motif>
      <circle cx="80" cy="46" r="26" fill={C.white} stroke={C.navy} strokeWidth="2" />
      <ellipse cx="80" cy="46" rx="11" ry="26" fill="none" stroke={C.pale} strokeWidth="2" />
      <path d="M54 46 h52 M58 33 h44 M58 59 h44" stroke={C.pale} strokeWidth="2" />
      <ellipse
        className="fh-trail"
        cx="80"
        cy="46"
        rx="46"
        ry="15"
        fill="none"
        stroke={C.blue}
        strokeWidth="2"
        strokeDasharray="4 9"
        transform="rotate(-18 80 46)"
      />
      <circle cx="122" cy="32" r="5" fill={C.tan} stroke={C.navy} strokeWidth="1.5" />
    </Motif>
  );
}

/** End-to-end: one line from origin to destination, with stops on the way. */
export function EndToEndIllustration() {
  const stops = [22, 51, 80, 109, 138];
  return (
    <Motif>
      <path d="M22 50 H138" stroke={C.pale} strokeWidth="4" strokeLinecap="round" />
      {stops.map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy="50"
          r="7"
          fill={i === 0 || i === stops.length - 1 ? C.navy : C.white}
          stroke={C.navy}
          strokeWidth="2"
        />
      ))}
      <g className="fh-bob">
        <rect x="70" y="24" width="20" height="14" rx="2" fill={C.tan} stroke={C.navy} strokeWidth="1.5" />
        <path d="M80 38 v5" stroke={C.navy} strokeWidth="1.5" />
      </g>
    </Motif>
  );
}

/** Safety and compliance: a shield with a tick. */
export function ShieldIllustration() {
  return (
    <Motif>
      <path
        d="M80 14 l28 10 v20 c0 18 -12 28 -28 34 c-16 -6 -28 -16 -28 -34 V24 z"
        fill={C.white}
        stroke={C.navy}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M80 22 l20 7 v15 c0 13 -8 21 -20 26 z" fill={C.pale} />
      <path
        className="fh-stamp"
        d="M67 46 l9 9 l18 -20"
        fill="none"
        stroke={C.deep}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Motif>
  );
}

/** Customer satisfaction: a parcel with a blue tick badge. */
export function ParcelIllustration() {
  return (
    <Motif>
      <path
        d="M46 40 l34 -14 l34 14 v30 l-34 12 l-34 -12 z"
        fill={C.tan}
        stroke={C.navy}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M46 40 l34 12 l34 -12 M80 52 v30" fill="none" stroke={C.navy} strokeWidth="2" strokeLinejoin="round" />
      <path d="M63 33 l34 12 v10" fill="none" stroke={C.white} strokeWidth="5" />
      <g className="fh-stamp">
        <circle cx="114" cy="30" r="13" fill={C.blue} stroke={C.white} strokeWidth="3" />
        <path d="M108 30 l4 5 l8 -9" fill="none" stroke={C.white} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Motif>
  );
}
