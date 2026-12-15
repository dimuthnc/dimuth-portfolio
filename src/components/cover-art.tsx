// Decorative covers for posts and projects without a screenshot.
const rings = Array.from({ length: 12 }, (_, i) => i)

export function CoverArt({ index }: { index: number }) {
  const variant = index % 3
  return (
    <svg className="studio-cover" data-variant={variant} aria-hidden="true"
      viewBox="0 0 220 124" preserveAspectRatio="xMidYMid slice">
      {variant === 0 && (
        <>
          <circle cx="110" cy="62" r="46" />
          <g transform="rotate(-40 110 62)" fill="none" stroke="currentColor" strokeWidth="1.6">
            {rings.map(i => <ellipse key={i} cx="110" cy="62" rx="46" ry={4 + i * 3.7} />)}
          </g>
          <circle cx="151" cy="33" r="9" fill="currentColor" />
        </>
      )}
      {variant === 1 && [0, 1, 2, 3, 4].map(i => (
        <g key={i} transform={`translate(54 ${77 - i * 10})`}>
          <path d="M0 0l56-23 56 23v8l-56 24-56-24z" fill="currentColor" />
          <path d="M0 0l56-23 56 23-56 23z" stroke="currentColor" />
        </g>
      ))}
      {variant === 2 && rings.map(i => (
        <circle key={i} cx={73 + i * 7} cy={77 - i * 3} r="34" stroke="currentColor"
          strokeWidth="1.6" fill={i === 0 || i === 11 ? "inherit" : "none"} />
      ))}
    </svg>
  )
}
