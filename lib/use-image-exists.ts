'use client'

import { useEffect, useState } from 'react'

export type EtatImage = 'chargement' | 'disponible' | 'absente'

/**
 * Détecte si une image existe réellement à `src` en tentant de la charger.
 * Bascule automatiquement entre image réelle et placeholder sans intervention manuelle.
 */
export function useImageExists(src: string): EtatImage {
  const [etat, setEtat] = useState<EtatImage>('chargement')

  useEffect(() => {
    let annule = false
    setEtat('chargement')
    const img = new window.Image()
    img.onload = () => {
      if (!annule) setEtat('disponible')
    }
    img.onerror = () => {
      if (!annule) setEtat('absente')
    }
    img.src = src
    return () => {
      annule = true
    }
  }, [src])

  return etat
}
