// Custom brand icons (rosary, sacred heart) drawn as SVG with currentColor so
// they tint to the surrounding text color, plus a helper for the PNG artwork.

interface IconProps {
  size?: number;
  className?: string;
}

// Round computed coordinates so SSR and client markup match (no hydration drift).
const r = (n: number) => Math.round(n * 1000) / 1000;

export function RosaryIcon({ size = 22, className }: IconProps) {
  const beads: [number, number][] = [
    [30, 22], [22, 37], [24, 53], [35, 64],
    [70, 22], [78, 37], [76, 53], [65, 64],
    [50, 70],
  ];
  const cross = "M45 73 L55 73 L55 81 L64 81 L64 91 L55 91 L55 99 L45 99 L45 91 L36 91 L36 81 L45 81 Z";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor">
      {beads.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={5.5} strokeWidth={4.5} />
      ))}
      <path d={cross} strokeWidth={4.5} strokeLinejoin="round" />
    </svg>
  );
}

export function SacredHeartIcon({ size = 22, className }: IconProps) {
  const cx = 50;
  const cy = 52;
  const rays = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const outer = i % 2 === 0 ? 47 : 40;
    rays.push(
      <line
        key={i}
        x1={r(cx + 26 * Math.cos(a))}
        y1={r(cy + 26 * Math.sin(a))}
        x2={r(cx + outer * Math.cos(a))}
        y2={r(cy + outer * Math.sin(a))}
        strokeWidth={2}
        strokeLinecap="round"
      />,
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor">
      {rays}
      <path d="M50 66 C43 59 33 53 33 46 C33 41 37 38 41 38 C45 38 48 41 50 44 C52 41 55 38 59 38 C63 38 67 41 67 46 C67 53 57 59 50 66 Z" strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M35 49 C42 53 58 53 65 49" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M50 41 C46 36 47 31 50 27 C53 31 54 36 50 41 Z" strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  );
}

/** PNG artwork icon (Mary / Perpetual Help) on a white tile. */
export function ImageIcon({ src, size = 22, alt = "" }: { src: string; size?: number; alt?: string }) {
  return (
    <span
      className="inline-flex items-center justify-center overflow-hidden rounded bg-white"
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} style={{ width: size, height: size, objectFit: "contain" }} />
    </span>
  );
}
