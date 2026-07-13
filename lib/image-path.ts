import type { CategorieId } from './data'

/**
 * Convention de nommage des images : /public/images/[pays]/[categorie].jpg
 * Voir IMAGES.md à la racine pour la liste exacte des 60 fichiers attendus.
 */
export function cheminImage(paysId: string, categorie: CategorieId): string {
  return `/images/${paysId}/${categorie}.jpg`
}

export function nomFichierImage(categorie: CategorieId): string {
  return `${categorie}.jpg`
}
