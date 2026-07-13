'use client'

import { Check, Plus, Star, Utensils, Shirt, Music, Mountain } from 'lucide-react'
import type { CarteImage, CategorieId } from '@/lib/data'
import { getCategorie } from '@/lib/data'
import { cn } from '@/lib/utils'

const CAT_ICONS: Record<CategorieId, typeof Star> = {
  personnalite: Star,
  plat: Utensils,
  tenue: Shirt,
  danse: Music,
  paysage: Mountain,
}

export function ImageSlot({
  carte,
  afficherIndices,
  onClick,
}: {
  carte: CarteImage
  afficherIndices: boolean
  onClick: () => void
}) {
  const categorie = getCategorie(carte.categorie)
  const Icon = CAT_ICONS[carte.categorie]
  const complet = Boolean(carte.imageUrl)

  return (
    <button
      onClick={onClick}
      className={cn(
        'group relative flex aspect-[4/3] flex-col overflow-hidden rounded-xl border text-left transition-all',
        complet
          ? 'border-success/40 bg-card hover:border-success'
          : 'border-dashed border-border bg-background hover:border-primary/60',
      )}
    >
      {/* Badge d'état */}
      <span
        className={cn(
          'absolute right-2 top-2 z-10 flex size-5 items-center justify-center rounded-full text-white shadow',
          complet ? 'bg-success' : 'bg-destructive',
        )}
        aria-label={complet ? 'Complète' : 'Image manquante'}
      >
        {complet ? <Check className="size-3" /> : <Plus className="size-3" />}
      </span>

      {complet ? (
        <img
          src={carte.imageUrl || '/placeholder.svg'}
          alt={`${categorie.label} — ${carte.pays}`}
          className="size-full object-cover transition-transform group-hover:scale-105"
        />
      ) : afficherIndices ? (
        <div className="flex size-full flex-col justify-between gap-2 p-3">
          <Icon className="size-4 text-primary" />
          <p className="text-pretty text-xs leading-snug text-foreground">
            {carte.indiceTexte}
          </p>
        </div>
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-1.5 text-muted-foreground">
          <Plus className="size-6" />
          <span className="text-xs font-medium">Ajouter une image</span>
        </div>
      )}

      {/* Bandeau catégorie */}
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-black/70 to-transparent px-2.5 py-1.5 text-xs font-medium text-white">
        <Icon className="size-3.5" />
        {categorie.labelCourt}
      </span>
    </button>
  )
}
