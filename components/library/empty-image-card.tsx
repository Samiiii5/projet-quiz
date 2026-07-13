import { ImageOff, Star, Utensils, Shirt, Music, Mountain } from 'lucide-react'
import type { CategorieId } from '@/lib/data'
import { getCategorie } from '@/lib/data'

const CAT_ICONS: Record<CategorieId, typeof Star> = {
  personnalite: Star,
  plat: Utensils,
  tenue: Shirt,
  danse: Music,
  paysage: Mountain,
}

export function EmptyImageCard({
  pays,
  categorie,
}: {
  pays: string
  categorie: CategorieId
}) {
  const cat = getCategorie(categorie)
  const Icon = CAT_ICONS[categorie]

  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-secondary/60 to-background p-3 text-center">
      <span className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-4" />
      </span>
      <div>
        <p className="text-xs font-semibold leading-tight">{pays}</p>
        <p className="text-[11px] text-muted-foreground">{cat.labelCourt}</p>
      </div>
      <span className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        <ImageOff className="size-3" />
        Image à ajouter
      </span>
    </div>
  )
}
