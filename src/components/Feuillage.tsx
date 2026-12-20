/** Petite branche décorative servant de séparateur (provisoire, à affiner en phase 3). */
export function Feuillage({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <path
        d="M8 12 H152"
        stroke="var(--color-vert-eau)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {[28, 52, 76, 100, 124].map((x, i) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={i % 2 ? 7 : 17}
            rx="7"
            ry="3.2"
            transform={`rotate(${i % 2 ? -25 : 25} ${x} ${i % 2 ? 7 : 17})`}
            fill="var(--color-vert-eau)"
          />
        </g>
      ))}
      <circle cx="80" cy="12" r="3.5" fill="var(--color-peche)" />
    </svg>
  );
}
