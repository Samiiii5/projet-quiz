'use client'

import { useEffect, useRef, useState } from 'react'
import { Upload, Link2, Trash2, X, Lightbulb } from 'lucide-react'
import type { CarteImage } from '@/lib/data'
import { getCategorie } from '@/lib/data'
import { useStore } from '@/lib/store'
import { FlagBadge } from '@/components/flag-badge'

export function CardEditor({
  carte,
  onClose,
}: {
  carte: CarteImage
  onClose: () => void
}) {
  const { definirImage, retirerImage } = useStore()
  const [urlSaisie, setUrlSaisie] = useState('')
  const [erreur, setErreur] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const categorie = getCategorie(carte.categorie)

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

  const handleFile = (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErreur('Veuillez sélectionner un fichier image.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      definirImage(carte.id, reader.result as string)
      onClose()
    }
    reader.readAsDataURL(file)
  }

  const handleUrl = () => {
    if (!urlSaisie.trim()) return
    definirImage(carte.id, urlSaisie.trim())
    onClose()
  }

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
              <p className="text-xs text-muted-foreground">
                {categorie.label}
              </p>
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

        {/* Indice */}
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-border bg-background p-3">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">{carte.indiceTexte}</p>
        </div>

        {/* Aperçu actuel */}
        {carte.imageUrl && (
          <div className="mb-4">
            <img
              src={carte.imageUrl || '/placeholder.svg'}
              alt={`${categorie.label} — ${carte.pays}`}
              className="max-h-48 w-full rounded-lg object-cover"
            />
          </div>
        )}

        {/* Upload */}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          onClick={() => fileRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background py-3 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Upload className="size-4" />
          Uploader depuis mon ordinateur
        </button>

        {/* Séparateur */}
        <div className="my-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          ou
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* URL */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Link2 className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="url"
              value={urlSaisie}
              onChange={(e) => {
                setUrlSaisie(e.target.value)
                setErreur('')
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) handleUrl()
              }}
              placeholder="Coller une URL d'image…"
              className="w-full rounded-lg border border-border bg-background py-2 pl-8 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>
          <button
            onClick={handleUrl}
            className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ajouter
          </button>
        </div>

        {erreur && (
          <p className="mt-2 text-sm text-destructive">{erreur}</p>
        )}

        {/* Retirer */}
        {carte.imageUrl && (
          <button
            onClick={() => {
              retirerImage(carte.id)
              onClose()
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/20"
          >
            <Trash2 className="size-4" />
            Retirer l&apos;image
          </button>
        )}
      </div>
    </div>
  )
}
