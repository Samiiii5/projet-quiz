'use client'

import { useMemo } from 'react'
import { Heatmap } from '@/components/progression/heatmap'
import { useStore } from '@/lib/store'
import { PAYS, CATEGORIES } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

const legende = [
  { label: 'Non testé', className: 'bg-muted/40' },
  { label: '0-39%', className: 'bg-destructive/80' },
  { label: '40-59%', className: 'bg-warning/70' },
  { label: '60-79%', className: 'bg-success/50' },
  { label: '80-100%', className: 'bg-success/80' },
]

export default function ProgressionPage() {
  const { stats, reinitialiserStats, cellule } = useStore()

  const resume = useMemo(() => {
    let tent = 0
    let reus = 0
    for (const s of Object.values(stats)) {
      tent += s.tentatives
      reus += s.reussites
    }

    let meilleurPays: { nom: string; taux: number } | null = null
    let pirePays: { nom: string; taux: number } | null = null
    for (const pays of PAYS) {
      let t = 0
      let r = 0
      for (const cat of CATEGORIES) {
        const { stat } = cellule(pays.id, cat.id)
        t += stat.tentatives
        r += stat.reussites
      }
      if (t === 0) continue
      const taux = Math.round((r / t) * 100)
      if (!meilleurPays || taux > meilleurPays.taux)
        meilleurPays = { nom: pays.nom, taux }
      if (!pirePays || taux < pirePays.taux) pirePays = { nom: pays.nom, taux }
    }

    return {
      tentatives: tent,
      taux: tent === 0 ? null : Math.round((reus / tent) * 100),
      meilleurPays,
      pirePays,
    }
  }, [stats, cellule])

  return (
    <div className="min-h-dvh">
      <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Progression
            </h1>
            <p className="mt-1 text-muted-foreground">
              Ton taux de réussite par pays et par catégorie.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={reinitialiserStats}
            className="gap-2 bg-transparent"
          >
            <RotateCcw className="size-4" />
            Réinitialiser
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Tentatives" value={String(resume.tentatives)} />
          <StatCard
            label="Réussite globale"
            value={resume.taux === null ? '—' : `${resume.taux}%`}
          />
          <StatCard
            label="Meilleur pays"
            value={resume.meilleurPays?.nom ?? '—'}
            hint={
              resume.meilleurPays ? `${resume.meilleurPays.taux}%` : undefined
            }
          />
          <StatCard
            label="À travailler"
            value={resume.pirePays?.nom ?? '—'}
            hint={resume.pirePays ? `${resume.pirePays.taux}%` : undefined}
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {legende.map((l) => (
            <div key={l.label} className="flex items-center gap-2">
              <span className={`size-4 rounded ${l.className}`} />
              <span className="text-sm text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <Heatmap />
        </div>
      </main>
    </div>
  )
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 truncate text-xl font-bold md:text-2xl">{value}</p>
      {hint && <p className="text-sm text-primary">{hint}</p>}
    </div>
  )
}
