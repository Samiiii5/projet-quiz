'use client'

import { useEffect } from 'react'
import { Lightbulb, FolderOpen, Check, X } from 'lucide-react'
import type { CarteImage } from '@/lib/data'
import { getCategorie } from '@/lib/data'
import { useImageExists } from '@/lib/use-image-exists'
import { FlagBadge } from '@/components/flag-badge'
import { EmptyImageCard } from './empty-image-card'
import { cn } from '@/lib/utils'

export function CardDetail({
  carte,
  onClose,
}: {
  carte: CarteImage
  onClose: () => void
}) {
  const categorie = getCategorie(carte.categorie)
  const etat = useImageExists(carte.imagePath)
  const disponible = etat === 'disponible'

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <FlagBadge paysId={carte.paysId} className="size-7" />
            <div>
              <h3 className="font-bold leading-tight">{carte.pays}</h3>
              <p className="text-xs text-muted-foreground">{categorie.label}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Fermer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Aperçu */}
        <div className="mb-4 aspect-[4/3] overflow-hidden rounded-lg border border-border">
          {disponible ? (
            <img
              src={carte.imagePath}
              alt={`${categorie.label} — ${carte.pays}`}
              className="size-full object-cover"
            />
          ) : (
            <EmptyImageCard pays={carte.pays} categorie={carte.categorie} />
          )}
        </div>

        {/* Statut + chemin attendu */}
        <div
          className={cn(
            'mb-4 flex items-start gap-2 rounded-lg border p-3',
            disponible
              ? 'border-success/30 bg-success/10'
              : 'border-border bg-background',
          )}
        >
          <FolderOpen className="mt-0.5 size-4 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-semibold">
              {disponible ? (
                <Check className="size-3.5 text-success" />
              ) : (
                <X className="size-3.5 text-destructive" />
              )}
              {disponible ? 'Image détectée' : 'Aucun fichier trouvé'}
            </p>
            <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
              public{carte.imagePath}
            </p>
          </div>
        </div>

        {/* Indice */}
        <div className="mb-2 flex items-start gap-2 rounded-lg border border-border bg-background p-3">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">{carte.indiceTexte}</p>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Déposez simplement le fichier image à l&apos;emplacement ci-dessus
          (voir <span className="font-mono">IMAGES.md</span>) — aucune
          modification de code n&apos;est nécessaire, l&apos;image s&apos;affichera
          automatiquement.
        </p>
      </div>
    </div>
  )
}
