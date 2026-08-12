// Each business category gets its own abstract "signature mark" instead of
// stock photography — cheaper, never breaks, never looks like a stock photo,
// and speaks the visual language of that trade (blueprint lines for
// contractors, ripples for home services, a ledger pad for professional
// services, and so on). Rendered behind the hero at low opacity.

type PatternProps = {
  color: string;
  className?: string;
};

export function SkinPattern({ kind, color, className }: PatternProps & { kind: string }) {
  switch (kind) {
    case "blueprint":
      return <BlueprintPattern color={color} className={className} />;
    case "ripple":
      return <RipplePattern color={color} className={className} />;
    case "shelf":
      return <ShelfPattern color={color} className={className} />;
    case "weave":
      return <WeavePattern color={color} className={className} />;
    case "ledger":
      return <LedgerPattern color={color} className={className} />;
    case "blob":
      return <BlobPattern color={color} className={className} />;
    default:
      return <DotGridPattern color={color} className={className} />;
  }
}

function BlueprintPattern({ color, className }: PatternProps) {
  const id = "bp-grid";
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke={color} strokeOpacity="0.18" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <path d="M40 240 L40 60 L220 60" stroke={color} strokeOpacity="0.5" strokeWidth="2" />
      <path d="M40 60 l-8 -8 M40 60 l8 -8" stroke={color} strokeOpacity="0.5" strokeWidth="2" />
      <circle cx="220" cy="60" r="4" fill={color} fillOpacity="0.6" />
      <path d="M300 220 h60 M330 190 v60" stroke={color} strokeOpacity="0.35" strokeWidth="2" />
    </svg>
  );
}

function RipplePattern({ color, className }: PatternProps) {
  const rings = [30, 55, 80, 105, 130];
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      {rings.map((r) => (
        <circle key={r} cx="320" cy="90" r={r} stroke={color} strokeOpacity={0.35 - r / 500} strokeWidth="1.5" />
      ))}
      {rings.slice(0, 3).map((r) => (
        <circle key={`b-${r}`} cx="70" cy="240" r={r * 0.7} stroke={color} strokeOpacity={0.3 - r / 600} strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function ShelfPattern({ color, className }: PatternProps) {
  const cells = [
    [20, 30, 46, 60],
    [80, 50, 34, 40],
    [128, 20, 40, 70],
    [180, 60, 50, 30],
    [244, 30, 30, 60],
    [288, 10, 46, 80],
  ];
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      {cells.map(([x, y, w, h], idx) => (
        <rect key={idx} x={x} y={y} width={w} height={h} rx="6" stroke={color} strokeOpacity="0.35" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function WeavePattern({ color, className }: PatternProps) {
  const id = "weave-lines";
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="10" x2="40" y2="10" stroke={color} strokeOpacity="0.22" strokeWidth="3" />
          <line x1="0" y1="30" x2="40" y2="30" stroke={color} strokeOpacity="0.22" strokeWidth="3" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
    </svg>
  );
}

function LedgerPattern({ color, className }: PatternProps) {
  const lines = Array.from({ length: 9 }, (_, i) => 20 + i * 28);
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      {lines.map((y, idx) => (
        <line key={y} x1="30" y1={y} x2="370" y2={y} stroke={color} strokeOpacity={idx === 3 ? 0.55 : 0.18} strokeWidth={idx === 3 ? 2 : 1} />
      ))}
      <line x1="60" y1="10" x2="60" y2="290" stroke={color} strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

function BlobPattern({ color, className }: PatternProps) {
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <path
        d="M300 60 C360 90 370 160 330 200 C290 240 210 230 190 180 C170 130 210 100 240 80 C260 66 280 50 300 60Z"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M100 220 C60 200 50 150 90 120 C130 90 190 100 200 140 C210 180 170 200 150 210 C130 220 120 230 100 220Z"
        fill={color}
        fillOpacity="0.1"
      />
    </svg>
  );
}

function DotGridPattern({ color, className }: PatternProps) {
  const id = "dot-grid";
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill={color} fillOpacity="0.3" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
    </svg>
  );
}
