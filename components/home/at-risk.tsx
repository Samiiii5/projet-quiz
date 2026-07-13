'use client'

import Link from 'next/link'
import { AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react'
import { useStore, PAYS } from '@/lib/store'
import { FlagBadge } from '@/components/flag-badge'

export function AtRisk() {
  const { tauxReussitePays } = useStore()

  const aRisque = PAYS.map((p) => ({
    pays: p,
    taux: tauxReussitePays(p.id),
  })).filter((x) => x.taux !== null && (x.taux as number) < 60) as {
    pays: (typeof PAYS)[number]
    taux: number
  }[]

  aRisque.sort((a, b) => a.taux - b.taux)

  if (aRisque.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-success/30 bg-success/10 p-4">
        <ShieldCheck className="size-5 shrink-0 text-success" />
        <p className="text-sm text-foreground">
          Aucun pays à risque pour l&apos;instant. Lancez quelques
          entraînements pour repérer vos points faibles.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="size-5 text-destructive" />
          <h2 className="text-sm font-bold text-foreground">
            Pays à risque{' '}
            <span className="text-muted-foreground">
              (réussite &lt; 60 %)
            </span>
          </h2>
        </div>
        <Link
          href={`/jeu?mode=pays&filtre=${aRisque[0].pays.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-destructive px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          Réviser maintenant
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {aRisque.map(({ pays, taux }) => (
          <Link
            key={pays.id}
            href={`/jeu?mode=pays&filtre=${pays.id}`}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-destructive/50"
          >
            <FlagBadge paysId={pays.id} className="size-4" />
            {pays.nom}
            <span className="font-mono text-destructive">{taux}%</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
