export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NRDL"
      role="img"
    >
      {/* Left hemisphere: dotted longitude/latitude wireframe */}
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="0.6 2.2"
        opacity="0.75"
      >
        <ellipse cx="35" cy="50" rx="28" ry="28" />
        <path d="M35 22 Q 20 50 35 78" />
        <path d="M35 22 Q 26 50 35 78" />
        <path d="M35 22 Q 44 50 35 78" />
        <path d="M35 22 Q 50 50 35 78" />
        <path d="M7 50 H 63" />
        <path d="M11 36 H 59" />
        <path d="M11 64 H 59" />
        <path d="M17 26 H 53" />
        <path d="M17 74 H 53" />
      </g>

      {/* Vertical divider (subtle) */}
      <line
        x1="35"
        y1="20"
        x2="35"
        y2="80"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.55"
      />

      {/* Right hemisphere: nodes + edges */}
      <g stroke="currentColor" strokeWidth="0.9" opacity="0.9" fill="none">
        <path d="M35 30 L52 24 L62 34 L58 48 L70 42 L74 56 L62 66 L52 76 L40 70 L38 58 L52 50 L44 40 Z" />
        <line x1="35" y1="30" x2="52" y2="50" />
        <line x1="35" y1="50" x2="52" y2="50" />
        <line x1="35" y1="70" x2="40" y2="70" />
        <line x1="44" y1="40" x2="62" y2="34" />
        <line x1="52" y1="50" x2="70" y2="42" />
        <line x1="52" y1="50" x2="74" y2="56" />
        <line x1="52" y1="50" x2="58" y2="48" />
        <line x1="38" y1="58" x2="62" y2="66" />
        <line x1="35" y1="70" x2="52" y2="76" />
        <line x1="35" y1="30" x2="44" y2="40" />
        <line x1="35" y1="50" x2="38" y2="58" />
      </g>

      {/* Nodes */}
      <g fill="currentColor">
        {[
          [35, 30],
          [35, 50],
          [35, 70],
          [44, 40],
          [52, 24],
          [52, 50],
          [52, 76],
          [58, 48],
          [62, 34],
          [62, 66],
          [70, 42],
          [74, 56],
          [40, 70],
          [38, 58],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.7" />
        ))}
      </g>
    </svg>
  );
}
