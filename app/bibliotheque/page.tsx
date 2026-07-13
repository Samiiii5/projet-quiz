'use client'

import { useMemo, useState } from 'react'
import { Lightbulb, ImageIcon, ListChecks } from 'lucide-react'
import { useStore, PAYS } from '@/lib/store'
import { getCategorie, type CarteImage } from '@/lib/data'
import { FlagBadge } from '@/components/flag-badge'
import { ImageSlot } from '@/components/library/image-slot'
import { CardDetail } from '@/components/library/card-detail'
import { cn } from '@/lib/utils'

export default function BibliothequePage() {
  const { cartes, nbImages, cartesManquantes } = useStore()
  const [afficherIndices, setAfficherIndices] = useState(false)
  const [afficherManquantes, setAfficherManquantes] = useState(false)
  const [editionId, setEditionId] = useState<string | null>(null)

  const parPays = useMemo(() => {
    const map = new Map<string, CarteImage[]>()
    for (const c of cartes) {
      const arr = map.get(c.paysId) ?? []
      arr.push(c)
      map.set(c.paysId, arr)
    }
    return map
  }, [cartes])

  const carteEnEdition = cartes.find((c) => c.id === editionId) ?? null
  const pct = Math.round((nbImages / 60) * 100)

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Bibliothèque d&apos;images
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Les 60 emplacements (12 pays × 5 catégories) sont détectés
          automatiquement depuis <span className="font-mono">/public/images</span>.
          Déposez vos fichiers selon la convention décrite dans{' '}
          <span className="font-mono">IMAGES.md</span> — aucune modification de
          code n&apos;est nécessaire.
        </p>
      </div>

      {/* Barre d'outils sticky */}
      <div className="sticky top-14 z-30 mb-6 flex flex-col gap-3 rounded-xl border border-border bg-card/90 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <ImageIcon className="size-5 text-primary" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-bold">{nbImages}/60</span>
              <span className="text-sm text-muted-foreground">
                images ajoutées
              </span>
            </div>
            <div className="mt-1 h-1.5 w-40 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setAfficherManquantes((v) => !v)}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors',
              afficherManquantes
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-border bg-background hover:border-primary/50',
            )}
          >
            <ListChecks className="size-4" />
            {afficherManquantes
              ? 'Masquer la liste des manquantes'
              : `Voir les ${cartesManquantes.length} manquantes`}
          </button>
          <button
            onClick={() => setAfficherIndices((v) => !v)}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors',
              afficherIndices
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-border bg-background hover:border-primary/50',
            )}
          >
            <Lightbulb className="size-4" />
            {afficherIndices
              ? 'Indices texte affichés'
              : 'Remplir avec les indices texte'}
          </button>
        </div>
      </div>

      {afficherManquantes && (
        <div className="mb-8 rounded-xl border border-border bg-card p-4">
          <h2 className="mb-3 text-sm font-bold">
            Cases encore en placeholder ({cartesManquantes.length}/60)
          </h2>
          <ul className="grid grid-cols-1 gap-1.5 font-mono text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-3">
            {cartesManquantes.map((c) => (
              <li key={c.id} className="truncate">
                public{c.imagePath}{' '}
                <span className="text-foreground/60">
                  ({c.pays} · {getCategorie(c.categorie).labelCourt})
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Sections par pays */}
      <div className="space-y-8">
        {PAYS.map((pays) => {
          const cartesPays = parPays.get(pays.id) ?? []
          const complets = cartesPays.filter(
            (c) => !cartesManquantes.includes(c),
          ).length
          return (
            <section key={pays.id}>
              <div className="mb-3 flex items-center gap-2.5">
                <FlagBadge paysId={pays.id} className="size-7" />
                <h2 className="text-lg font-bold">{pays.nom}</h2>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 font-mono text-xs',
                    complets === 5
                      ? 'bg-success/15 text-success'
                      : 'bg-muted text-muted-foreground',
                  )}
                >
                  {complets}/5
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {cartesPays.map((carte) => (
                  <ImageSlot
                    key={carte.id}
                    carte={carte}
                    afficherIndices={afficherIndices}
                    onClick={() => setEditionId(carte.id)}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {carteEnEdition && (
        <CardDetail carte={carteEnEdition} onClose={() => setEditionId(null)} />
      )}
    </main>
  )
}
