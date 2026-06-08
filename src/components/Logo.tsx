// Brand logo: candle flame within a radiant halo, with the motto + tagline.
// Pure SVG, so it renders crisply at any size and works on the server.

const C = {
  ringFaint: "#7F77DD",
  ring: "#534AB7",
  ray: "#7F77DD",
  orb: "#EEEDFE",
  candle: "#D3D1C7",
  candleShade: "#B4B2A9",
  wick: "#444441",
  flameOuter: "#EF9F27",
  flameMid: "#FAC775",
  flameCore: "#FFF7ED",
  dot: "#AFA9EC",
  divider: "#AFA9EC",
  wordmark: "#CECBF6",
  tagline: "#B4B2A9",
};

const CX = 340;
const CY = 160;
const SERIF = "var(--font-serif)";

// Round so the server and client serialize identical strings (avoids hydration
// mismatches from full-precision floating-point coordinates).
const r = (n: number) => Math.round(n * 1000) / 1000;

export default function Logo({
  width = 220,
  showWordmark = true,
}: {
  width?: number;
  showWordmark?: boolean;
}) {
  const viewBox = showWordmark ? "150 61 380 303" : "236 56 208 208";
  const ratio = showWordmark ? 303 / 380 : 1;
  const height = width * ratio;

  const rays = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * (Math.PI / 180);
    rays.push(
      <line
        key={i}
        x1={r(CX + 86 * Math.cos(a))}
        y1={r(CY + 86 * Math.sin(a))}
        x2={r(CX + 94 * Math.cos(a))}
        y2={r(CY + 94 * Math.sin(a))}
        stroke={C.ray}
        strokeWidth={1.5}
        strokeLinecap="round"
      />,
    );
  }

  return (
    <svg width={width} height={height} viewBox={viewBox} role="img" aria-label="Pray with Saints">
      <circle cx={CX} cy={CY} r={96} fill="none" stroke={C.ringFaint} strokeWidth={1} strokeDasharray="4 6" opacity={0.2} />
      <circle cx={CX} cy={CY} r={78} fill="none" stroke={C.ring} strokeWidth={1.5} />
      {rays}
      <circle cx={CX} cy={CY} r={60} fill={C.orb} />
      <rect x={328} y={168} width={24} height={36} rx={3} fill={C.candle} />
      <rect x={344} y={168} width={8} height={36} rx={1} fill={C.candleShade} opacity={0.5} />
      <ellipse cx={340} cy={168} rx={12} ry={3} fill={C.candle} />
      <line x1={340} y1={168} x2={340} y2={157} stroke={C.wick} strokeWidth={1.5} strokeLinecap="round" />
      <path d="M340 108 C328 120 320 135 325 148 C328 156 335 160 340 158 C345 160 352 156 355 148 C360 135 352 120 340 108 Z" fill={C.flameOuter} />
      <path d="M340 116 C333 126 329 138 333 147 C335 153 338 156 340 155 C342 156 345 153 347 147 C351 138 347 126 340 116 Z" fill={C.flameMid} />
      <path d="M340 128 C337 134 336 141 337 146 C338 149 339 151 340 151 C341 151 342 149 343 146 C344 141 343 134 340 128 Z" fill={C.flameCore} />
      <circle cx={340} cy={82} r={3} fill={C.dot} />
      <circle cx={418} cy={160} r={3} fill={C.dot} />
      <circle cx={340} cy={238} r={3} fill={C.dot} />
      <circle cx={262} cy={160} r={3} fill={C.dot} />

      {showWordmark && (
        <>
          <line x1={180} y1={270} x2={500} y2={270} stroke={C.divider} strokeWidth={0.5} />
          <text x={340} y={301} fill={C.wordmark} fontFamily={SERIF} fontWeight={700} fontSize={23} textAnchor="middle">
            Lord, melt me like wax
          </text>
          <text x={340} y={329} fill={C.wordmark} fontFamily={SERIF} fontWeight={700} fontSize={23} textAnchor="middle">
            while You burn in me.
          </text>
          <text x={340} y={354} fill={C.tagline} fontFamily={SERIF} fontWeight={400} fontSize={13} letterSpacing={1.5} textAnchor="middle">
            PRAYWITHSAINTS.COM
          </text>
        </>
      )}
    </svg>
  );
}
