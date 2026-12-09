const BLADE = 'M0,0 C8,-12 26,-40 24,-80 C22,-92 6,-95 -2,-88 C-10,-70 -9,-34 0,0 Z';
const ANGLES = [0, 51.4, 102.8, 154.3, 205.7, 257.1, 308.6];

/** Logodaki dönen fan işareti */
export function FanMark({ color = '#f07c2a', className = 'fan-mark' }: { color?: string; className?: string }) {
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true">
      <circle r="96" fill="none" stroke={color} strokeWidth="10" />
      {ANGLES.map((a) => (<path key={a} d={BLADE} transform={`rotate(${a})`} fill={color} />))}
      <circle r="16" fill="#0a0e13" stroke={color} strokeWidth="8" />
    </svg>
  );
}

/** Arka plandaki akan hava çizgileri */
export function FlowLines({ w = 1440, h = 900, count = 16 }: { w?: number; h?: number; count?: number }) {
  const paths = Array.from({ length: count }, (_, i) => {
    const y = 120 + i * 48;
    const a = 40 + (i % 4) * 18;
    return `M-50,${y} C${w * 0.25},${y - a} ${w * 0.45},${y + a} ${w * 0.62},${y} S${w * 0.9},${y - a * 0.6} ${w + 50},${y + a * 0.3}`;
  });
  return (
    <svg className="flow" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="gflow" x1="0" x2="1">
          <stop offset="0" stopColor="#f07c2a" stopOpacity="0" />
          <stop offset=".5" stopColor="#ffb070" />
          <stop offset="1" stopColor="#f07c2a" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={i}>
          <path className="f2" d={d} />
          {i % 2 === 0 && <path className="f1" d={d} style={{ animationDelay: `-${(i * 0.7).toFixed(1)}s` }} />}
        </g>
      ))}
    </svg>
  );
}
