'use client'

export function CountdownRing({
  remaining,
  total,
  size = 64,
}: {
  remaining: number
  total: number
  size?: number
}) {
  const ratio = Math.max(0, Math.min(1, remaining / total))
  const stroke = 6
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r

  const couleur =
    ratio > 0.5
      ? 'var(--success)'
      : ratio > 0.25
        ? 'var(--warning)'
        : 'var(--destructive)'

  return (
    <div
      className="relative"
      style={{ width: size, height: size }}
      role="timer"
      aria-label={`${Math.ceil(remaining)} secondes restantes`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={couleur}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          style={{ transition: 'stroke-dashoffset 100ms linear, stroke 300ms' }}
        />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center font-mono text-lg font-bold tabular-nums"
        style={{ color: couleur }}
      >
        {Math.ceil(remaining)}
      </span>
    </div>
  )
}
