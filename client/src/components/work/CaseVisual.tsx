import type { CaseStudy } from '../../content/site';

/** Decorative, data-flavoured artwork for each card (no images to load). */
export function CaseVisual({ kind }: { kind: CaseStudy['visual'] }) {
  const stroke = 'var(--hairline-strong)';
  return (
    <svg
      className="case__visual"
      viewBox="0 0 400 225"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* grid */}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="225" stroke="var(--hairline)" />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 56} x2="400" y2={i * 56} stroke="var(--hairline)" />
      ))}

      {kind === 'bars' &&
        [70, 92, 60, 118, 84, 140, 104, 160].map((h, i) => (
          <rect
            key={i}
            x={200 + i * 23}
            y={200 - h}
            width="14"
            height={h}
            rx="2"
            fill={i === 7 ? 'var(--accent)' : stroke}
          />
        ))}

      {kind === 'scatter' &&
        Array.from({ length: 46 }, (_, i) => {
          const x = 190 + ((i * 37) % 190);
          const y = 30 + ((i * 53) % 160);
          const hot = i % 11 === 0;
          return <circle key={i} cx={x} cy={y} r={hot ? 5 : 3} fill={hot ? 'var(--accent)' : stroke} />;
        })}

      {kind === 'donut' && (
        <g transform="translate(292 122)" fill="none" strokeWidth="22">
          <circle r="60" stroke={stroke} />
          <circle
            r="60"
            stroke="var(--accent)"
            strokeDasharray={`${2 * Math.PI * 60 * 0.8} ${2 * Math.PI * 60}`}
            transform="rotate(-90)"
          />
        </g>
      )}

      {kind === 'stack' &&
        ['M', 'E', 'R', 'N'].map((l, i) => (
          <g key={l} transform={`translate(${196 + i * 12} ${52 + i * 34})`}>
            <rect width="140" height="28" rx="6" fill="none" stroke={i === 2 ? 'var(--accent)' : stroke} />
            <text x="12" y="19" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)">
              {['MongoDB', 'Express', 'React', 'Node.js'][i]}
            </text>
          </g>
        ))}
    </svg>
  );
}
