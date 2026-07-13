'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Shuffle,
  Layers,
  MapPin,
  Timer,
  ChevronRight,
  Star,
  Utensils,
  Shirt,
  Music,
  Mountain,
} from 'lucide-react'
import { PAYS, CATEGORIES } from '@/lib/store'
import { FlagBadge } from '@/components/flag-badge'
import { cn } from '@/lib/utils'

const CAT_ICONS: Record<string, typeof Star> = {
  personnalite: Star,
  plat: Utensils,
  tenue: Shirt,
  danse: Music,
  paysage: Mountain,
}

export function ModeSelector() {
  const router = useRouter()
  const [panneau, setPanneau] = useState<'categorie' | 'pays' | null>(null)

  const go = (params: string) => router.push(`/jeu?${params}`)

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Toutes les images */}
      <button
        onClick={() => go('mode=toutes')}
        className="group flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-5 text-left transition-all hover:border-primary/50 hover:bg-card/80"
      >
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Shuffle className="size-6" />
        </span>
        <div>
          <h3 className="flex items-center gap-1.5 font-bold">
            Toutes les images
            <ChevronRight className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Les 60 cartes dans un ordre aléatoire. L&apos;entraînement complet.
          </p>
        </div>
      </button>

      {/* Examen final */}
      <button
        onClick={() => go('mode=examen')}
        className="group flex flex-col items-start gap-3 rounded-2xl border border-primary/40 bg-primary/10 p-5 text-left transition-all hover:border-primary hover:bg-primary/15"
      >
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Timer className="size-6" />
        </span>
        <div>
          <h3 className="flex items-center gap-1.5 font-bold">
            Examen final chronométré
            <ChevronRight className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            20 images aléatoires, 8 secondes chacune. Score final détaillé.
          </p>
        </div>
      </button>

      {/* Par catégorie */}
      <div
        className={cn(
          'rounded-2xl border border-border bg-card p-5 transition-all',
          panneau === 'categorie' && 'border-primary/50',
        )}
      >
        <button
          onClick={() =>
            setPanneau(panneau === 'categorie' ? null : 'categorie')
          }
          className="group flex w-full items-start gap-3 text-left"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Layers className="size-6" />
          </span>
          <div>
            <h3 className="font-bold">Par catégorie</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Bachotez une faiblesse : les 12 plats, les 12 danses…
            </p>
          </div>
        </button>
        {panneau === 'categorie' && (
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {CATEGORIES.map((cat) => {
              const Icon = CAT_ICONS[cat.id]
              return (
                <button
                  key={cat.id}
                  onClick={() => go(`mode=categorie&filtre=${cat.id}`)}
                  className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="size-4 text-primary" />
                  {cat.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Par pays */}
      <div
        className={cn(
          'rounded-2xl border border-border bg-card p-5 transition-all',
          panneau === 'pays' && 'border-primary/50',
        )}
      >
        <button
          onClick={() => setPanneau(panneau === 'pays' ? null : 'pays')}
          className="group flex w-full items-start gap-3 text-left"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <MapPin className="size-6" />
          </span>
          <div>
            <h3 className="font-bold">Par pays</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Les 5 images d&apos;un seul pays en boucle jusqu&apos;au 5/5.
            </p>
          </div>
        </button>
        {panneau === 'pays' && (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {PAYS.map((pays) => (
              <button
                key={pays.id}
                onClick={() => go(`mode=pays&filtre=${pays.id}`)}
                className="flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 py-2 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
              >
                <FlagBadge paysId={pays.id} className="size-4" />
                <span className="truncate">{pays.nom}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
