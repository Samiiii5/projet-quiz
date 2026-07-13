'use client'

import { Star, Utensils, Shirt, Music, Mountain } from 'lucide-react'
import type { CarteImage, CategorieId } from '@/lib/data'
import { getCategorie } from '@/lib/data'
import { useImageExists } from '@/lib/use-image-exists'

const CAT_ICONS: Record<CategorieId, typeof Star> = {
  personnalite: Star,
  plat: Utensils,
  tenue: Shirt,
  danse: Music,
  paysage: Mountain,
}

export function GameStage({
  carte,
  revealed,
}: {
  carte: CarteImage
  revealed: boolean
}) {
  const categorie = getCategorie(carte.categorie)
  const Icon = CAT_ICONS[carte.categorie]
  const etat = useImageExists(carte.imagePath)
  const aImage = etat === 'disponible'

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black shadow-2xl">
      {/* Étiquette catégorie */}
      <div className="absolute left-4 top-4 z-20 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
        <Icon className="size-4 text-primary" />
        {categorie.label}
      </div>

      {aImage ? (
        <img
          src={carte.imagePath}
          alt={revealed ? `${categorie.label} — ${carte.pays}` : 'Image à identifier'}
          className="size-full object-cover transition-[filter,transform] duration-500 ease-out"
          style={{
            filter: revealed ? 'blur(0px)' : 'blur(24px)',
            transform: revealed ? 'scale(1)' : 'scale(1.08)',
          }}
        />
      ) : (
        <div
          className="flex size-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-secondary to-background p-8 text-center transition-[filter] duration-500 ease-out"
          style={{ filter: revealed ? 'blur(0px)' : 'blur(10px)' }}
        >
          <Icon className="size-10 text-primary" />
          <p className="max-w-xl text-balance text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
            {carte.indiceTexte}
          </p>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Indice — aucune image chargée
          </span>
        </div>
      )}

      {/* Voile pendant la phase masquée */}
      {!revealed && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/20">
          <span className="rounded-full bg-black/50 px-4 py-2 font-mono text-sm uppercase tracking-widest text-white/80">
            Quel pays&nbsp;?
          </span>
        </div>
      )}
    </div>
  )
}
