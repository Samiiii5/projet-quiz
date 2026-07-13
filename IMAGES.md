# Images — convention de nommage

Ce document décrit exactement où déposer les 60 images du module « Devine le
pays » pour qu'elles soient prises en compte **sans aucune modification de
code**.

## Convention

```
/public/images/[pays]/[categorie].jpg
```

- Format : `.jpg` (extension exacte requise, en minuscules).
- Les dossiers des 12 pays existent déjà dans `public/images/` (avec un
  fichier `.gitkeep` en attendant les vraies images) — il suffit d'y déposer
  les fichiers portant le nom exact ci-dessous.
- Dès qu'un fichier est présent au bon endroit, l'application le détecte
  automatiquement au chargement (aucun redémarrage, aucune ligne de code à
  toucher) et remplace le placeholder par l'image réelle, partout où la carte
  apparaît (bibliothèque, jeu, etc.).
- Tant qu'un fichier est absent, un placeholder stylisé (icône + nom du pays
  et de la catégorie, ou l'indice texte) s'affiche à la place.

Les 5 catégories, dans l'ordre attendu pour chaque pays :

| Fichier            | Catégorie                |
| ------------------ | ------------------------- |
| `personnalite.jpg` | Personnalité célèbre      |
| `plat.jpg`         | Plat traditionnel         |
| `tenue.jpg`        | Tenue traditionnelle      |
| `danse.jpg`        | Danse traditionnelle      |
| `paysage.jpg`      | Paysage emblématique      |

## Liste exacte des 60 fichiers attendus

```
public/images/niger/personnalite.jpg
public/images/niger/plat.jpg
public/images/niger/tenue.jpg
public/images/niger/danse.jpg
public/images/niger/paysage.jpg
public/images/mali/personnalite.jpg
public/images/mali/plat.jpg
public/images/mali/tenue.jpg
public/images/mali/danse.jpg
public/images/mali/paysage.jpg
public/images/madagascar/personnalite.jpg
public/images/madagascar/plat.jpg
public/images/madagascar/tenue.jpg
public/images/madagascar/danse.jpg
public/images/madagascar/paysage.jpg
public/images/gabon/personnalite.jpg
public/images/gabon/plat.jpg
public/images/gabon/tenue.jpg
public/images/gabon/danse.jpg
public/images/gabon/paysage.jpg
public/images/togo/personnalite.jpg
public/images/togo/plat.jpg
public/images/togo/tenue.jpg
public/images/togo/danse.jpg
public/images/togo/paysage.jpg
public/images/comores/personnalite.jpg
public/images/comores/plat.jpg
public/images/comores/tenue.jpg
public/images/comores/danse.jpg
public/images/comores/paysage.jpg
public/images/benin/personnalite.jpg
public/images/benin/plat.jpg
public/images/benin/tenue.jpg
public/images/benin/danse.jpg
public/images/benin/paysage.jpg
public/images/guinee/personnalite.jpg
public/images/guinee/plat.jpg
public/images/guinee/tenue.jpg
public/images/guinee/danse.jpg
public/images/guinee/paysage.jpg
public/images/guinee-bissau/personnalite.jpg
public/images/guinee-bissau/plat.jpg
public/images/guinee-bissau/tenue.jpg
public/images/guinee-bissau/danse.jpg
public/images/guinee-bissau/paysage.jpg
public/images/burkina-faso/personnalite.jpg
public/images/burkina-faso/plat.jpg
public/images/burkina-faso/tenue.jpg
public/images/burkina-faso/danse.jpg
public/images/burkina-faso/paysage.jpg
public/images/rdc/personnalite.jpg
public/images/rdc/plat.jpg
public/images/rdc/tenue.jpg
public/images/rdc/danse.jpg
public/images/rdc/paysage.jpg
public/images/sao-tome/personnalite.jpg
public/images/sao-tome/plat.jpg
public/images/sao-tome/tenue.jpg
public/images/sao-tome/danse.jpg
public/images/sao-tome/paysage.jpg
```

## Remarque — nom des dossiers pays

Les identifiants de dossier ne sont pas toujours l'orthographe complète du
pays (ils correspondent à l'`id` interne utilisé dans `lib/data.ts`) :

| Dossier          | Pays                     |
| ---------------- | ------------------------ |
| `niger`          | Niger                    |
| `mali`           | Mali                     |
| `madagascar`     | Madagascar               |
| `gabon`          | Gabon                    |
| `togo`           | Togo                     |
| `comores`        | Comores                  |
| `benin`          | Bénin                    |
| `guinee`         | Guinée                   |
| `guinee-bissau`  | Guinée-Bissau            |
| `burkina-faso`   | Burkina Faso             |
| `rdc`            | RDC                      |
| `sao-tome`       | Sao Tomé-et-Principe     |

## Suivi de progression

La page **Bibliothèque d'images** (`/bibliotheque`) affiche en direct le
compteur `X/60 images ajoutées` ainsi qu'un bouton « Voir les N manquantes »
qui liste précisément les chemins encore en placeholder.
