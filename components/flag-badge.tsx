import { getPays } from '@/lib/data'
import { cn } from '@/lib/utils'

export function FlagBadge({
  paysId,
  className,
}: {
  paysId: string
  className?: string
}) {
  const pays = getPays(paysId)
  if (!pays) return null
  return (
    <span
      role="img"
      aria-label={`Drapeau stylisé — ${pays.nom}`}
      className={cn(
        'inline-flex overflow-hidden rounded-md border border-border shadow-sm',
        pays.orientation === 'horizontal' ? 'flex-col' : 'flex-row',
        'size-6',
        className,
      )}
    >
      {pays.couleurs.map((couleur, i) => (
        <span
          key={i}
          className="flex-1"
          style={{ backgroundColor: couleur }}
        />
      ))}
    </span>
  )
}
