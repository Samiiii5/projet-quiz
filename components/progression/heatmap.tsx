'use client'

import { useStore } from '@/lib/store'
import { PAYS, CATEGORIES } from '@/lib/data'
import { FlagBadge } from '@/components/flag-badge'
import { cn } from '@/lib/utils'

function couleurTaux(taux: number | null) {
  if (taux === null) return 'bg-muted/40 text-muted-foreground'
  if (taux >= 80) return 'bg-success/80 text-success-foreground'
  if (taux >= 60) return 'bg-success/50 text-success-foreground'
  if (taux >= 40) return 'bg-warning/70 text-warning-foreground'
  if (taux >= 20) return 'bg-destructive/50 text-foreground'
  return 'bg-destructive/80 text-foreground'
}

export function Heatmap() {
  const { cellule } = useStore()

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-card p-3 text-left font-medium text-muted-foreground">
              Pays
            </th>
            {CATEGORIES.map((cat) => (
              <th
                key={cat.id}
                className="p-3 text-center font-medium text-muted-foreground"
              >
                {cat.labelCourt}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PAYS.map((pays) => (
            <tr key={pays.id} className="border-t border-border">
              <td className="sticky left-0 z-10 bg-card p-3">
                <div className="flex items-center gap-2">
                  <FlagBadge paysId={pays.id} className="size-5" />
                  <span className="font-medium">{pays.nom}</span>
                </div>
              </td>
              {CATEGORIES.map((cat) => {
                const { stat, taux } = cellule(pays.id, cat.id)
                return (
                  <td key={cat.id} className="p-1.5 text-center">
                    <div
                      className={cn(
                        'mx-auto flex h-12 w-full min-w-14 flex-col items-center justify-center rounded-md font-semibold tabular-nums transition-colors',
                        couleurTaux(taux),
                      )}
                      title={`${stat.reussites}/${stat.tentatives} réussites`}
                    >
                      <span>{taux === null ? '—' : `${taux}%`}</span>
                      {stat.tentatives > 0 && (
                        <span className="text-[10px] font-normal opacity-80">
                          {stat.reussites}/{stat.tentatives}
                        </span>
                      )}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
