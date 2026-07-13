'use client'

import Link from 'next/link'
import { AlertOctagon, ImageIcon, Target, Zap } from 'lucide-react'
import { useStore, PAYS } from '@/lib/store'
import { AtRisk } from '@/components/home/at-risk'
import { ModeSelector } from '@/components/home/mode-selector'

export default function HomePage() {
  const { nbImages, stats } = useStore()

  const totalTentatives = Object.values(stats).reduce(
    (n, s) => n + s.tentatives,
    0,
  )
  const totalReussites = Object.values(stats).reduce(
    (n, s) => n + s.reussites,
    0,
  )
  const precision =
    totalTentatives === 0
      ? null
      : Math.round((totalReussites / totalTentatives) * 100)

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-6">
      {/* Bandeau de rappel */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-warning/40 bg-warning/10 p-4">
        <AlertOctagon className="mt-0.5 size-5 shrink-0 text-warning" />
        <p className="text-sm font-medium leading-relaxed text-foreground">
          <span className="font-bold text-warning">Rappel :</span>{' '}
          Concentrez-vous uniquement sur les 12 pays listés — n&apos;incluez pas
          votre propre pays représenté au concours dans vos révisions.
        </p>
      </div>

      {/* Hero */}
      <section className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          Épreuve « Devine le pays »
        </span>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Identifiez le pays{' '}
          <span className="text-primary">avant la fin du compte à rebours.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
          Entraînement visuel façon salle de concours : une image floutée est
          projetée, vous avez quelques secondes pour reconnaître la
          personnalité, le plat, la tenue, la danse ou le paysage — puis
          l&apos;image se dévoile.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/jeu?mode=toutes"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Zap className="size-5" />
            Lancer un entraînement
          </Link>
          <Link
            href="/bibliotheque"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 font-semibold transition-colors hover:border-primary/50"
          >
            <ImageIcon className="size-5" />
            Gérer mes images
          </Link>
        </div>
      </section>

      {/* Stats rapides */}
      <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          icon={<ImageIcon className="size-5 text-primary" />}
          valeur={`${nbImages}/60`}
          label="Images ajoutées"
        />
        <StatCard
          icon={<Target className="size-5 text-success" />}
          valeur={precision === null ? '—' : `${precision}%`}
          label="Précision globale"
        />
        <StatCard
          icon={<Zap className="size-5 text-warning" />}
          valeur={String(totalTentatives)}
          label="Cartes jouées"
        />
        <StatCard
          icon={<AlertOctagon className="size-5 text-foreground" />}
          valeur={`${PAYS.length}`}
          label="Pays au programme"
        />
      </section>

      {/* Pays à risque */}
      <section className="mb-8">
        <AtRisk />
      </section>

      {/* Modes de jeu */}
      <section>
        <h2 className="mb-4 text-lg font-bold">Modes d&apos;entraînement</h2>
        <ModeSelector />
      </section>
    </main>
  )
}

function StatCard({
  icon,
  valeur,
  label,
}: {
  icon: React.ReactNode
  valeur: string
  label: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-2">{icon}</div>
      <div className="font-mono text-2xl font-bold tracking-tight">
        {valeur}
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  )
}
