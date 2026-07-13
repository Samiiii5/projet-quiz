'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  creerCartes,
  PAYS,
  CATEGORIES,
  type CarteImage,
  type CategorieId,
} from './data'

export type StatCarte = {
  tentatives: number
  reussites: number
  meilleurTempsMs: number | null
  derniereReussie: boolean | null
}

type StatsMap = Record<string, StatCarte>

type StoreValue = {
  cartes: CarteImage[]
  stats: StatsMap
  enregistrerResultat: (
    carteId: string,
    reussi: boolean,
    tempsMs: number,
  ) => void
  reinitialiserStats: () => void
  // images
  nbImages: number
  imageDisponible: (carteId: string) => boolean
  cartesManquantes: CarteImage[]
  // stats
  statPour: (carteId: string) => StatCarte
  tauxReussitePays: (paysId: string) => number | null
  tauxReussiteCategorie: (categorie: CategorieId) => number | null
  cellule: (paysId: string, categorie: CategorieId) => {
    carte: CarteImage
    stat: StatCarte
    taux: number | null
  }
}

const statVide = (): StatCarte => ({
  tentatives: 0,
  reussites: 0,
  meilleurTempsMs: null,
  derniereReussie: null,
})

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const cartes = useMemo(() => creerCartes(), [])
  const [stats, setStats] = useState<StatsMap>({})
  const [disponibles, setDisponibles] = useState<Record<string, boolean>>({})

  // Détecte automatiquement, une fois au montage, quelles images statiques
  // existent réellement sous /public/images — sans intervention manuelle.
  useEffect(() => {
    let annule = false
    cartes.forEach((carte) => {
      const img = new window.Image()
      img.onload = () => {
        if (!annule) setDisponibles((prev) => ({ ...prev, [carte.id]: true }))
      }
      img.onerror = () => {
        if (!annule) setDisponibles((prev) => ({ ...prev, [carte.id]: false }))
      }
      img.src = carte.imagePath
    })
    return () => {
      annule = true
    }
  }, [cartes])

  const enregistrerResultat = useCallback(
    (carteId: string, reussi: boolean, tempsMs: number) => {
      setStats((prev) => {
        const actuelle = prev[carteId] ?? statVide()
        const meilleur =
          reussi &&
          (actuelle.meilleurTempsMs === null || tempsMs < actuelle.meilleurTempsMs)
            ? tempsMs
            : actuelle.meilleurTempsMs
        return {
          ...prev,
          [carteId]: {
            tentatives: actuelle.tentatives + 1,
            reussites: actuelle.reussites + (reussi ? 1 : 0),
            meilleurTempsMs: meilleur,
            derniereReussie: reussi,
          },
        }
      })
    },
    [],
  )

  const reinitialiserStats = useCallback(() => setStats({}), [])

  const statPour = useCallback(
    (carteId: string) => stats[carteId] ?? statVide(),
    [stats],
  )

  const value = useMemo<StoreValue>(() => {
    const imageDisponible = (carteId: string) => disponibles[carteId] === true
    const nbImages = cartes.filter((c) => imageDisponible(c.id)).length
    const cartesManquantes = cartes.filter((c) => !imageDisponible(c.id))

    const tauxDeCartes = (predicate: (c: CarteImage) => boolean) => {
      const ids = cartes.filter(predicate).map((c) => c.id)
      let tent = 0
      let reus = 0
      for (const id of ids) {
        const s = stats[id]
        if (s) {
          tent += s.tentatives
          reus += s.reussites
        }
      }
      if (tent === 0) return null
      return Math.round((reus / tent) * 100)
    }

    return {
      cartes,
      stats,
      enregistrerResultat,
      reinitialiserStats,
      nbImages,
      imageDisponible,
      cartesManquantes,
      statPour,
      tauxReussitePays: (paysId: string) =>
        tauxDeCartes((c) => c.paysId === paysId),
      tauxReussiteCategorie: (categorie: CategorieId) =>
        tauxDeCartes((c) => c.categorie === categorie),
      cellule: (paysId: string, categorie: CategorieId) => {
        const carte = cartes.find(
          (c) => c.paysId === paysId && c.categorie === categorie,
        )!
        const stat = stats[carte.id] ?? statVide()
        const taux =
          stat.tentatives === 0
            ? null
            : Math.round((stat.reussites / stat.tentatives) * 100)
        return { carte, stat, taux }
      },
    }
  }, [cartes, stats, disponibles, enregistrerResultat, reinitialiserStats, statPour])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore doit être utilisé dans un StoreProvider')
  return ctx
}

export { PAYS, CATEGORIES }
