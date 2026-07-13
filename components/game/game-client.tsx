'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { X, Trophy, RotateCcw, Home, Target, Gauge, Zap } from 'lucide-react'
import { useStore } from '@/lib/store'
import {
  getCategorie,
  getPays,
  type CarteImage,
  type CategorieId,
} from '@/lib/data'
import { CountdownRing } from './countdown-ring'
import { CountryPicker } from './country-picker'
import { GameStage } from './game-stage'
import { RevealPanel } from './reveal-panel'
import { FlagBadge } from '@/components/flag-badge'

type Mode = 'toutes' | 'categorie' | 'pays' | 'examen'

type Resultat = {
  carte: CarteImage
  correct: boolean
  guess: string | null
  bonus: boolean
  tempsMs: number
  points: number
}

type Reveal = {
  correct: boolean
  guess: string | null
  bonus: boolean
  tempsMs: number
  timeout: boolean
}

const DUREE: Record<Mode, number> = {
  toutes: 10,
  categorie: 10,
  pays: 10,
  examen: 8,
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function construireQueue(
  mode: Mode,
  filtre: string | null,
  cartes: CarteImage[],
): CarteImage[] {
  let pool: CarteImage[]
  if (mode === 'categorie')
    pool = cartes.filter((c) => c.categorie === (filtre as CategorieId))
  else if (mode === 'pays') pool = cartes.filter((c) => c.paysId === filtre)
  else pool = [...cartes]
  pool = shuffle(pool)
  if (mode === 'examen') pool = pool.slice(0, 20)
  return pool
}

export function GameClient() {
  const params = useSearchParams()
  const mode = (params.get('mode') as Mode) || 'toutes'
  const filtre = params.get('filtre')
  const { cartes, enregistrerResultat } = useStore()
  const duree = DUREE[mode] ?? 10

  const [queue, setQueue] = useState<CarteImage[]>([])
  const [ready, setReady] = useState(false)
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<'guessing' | 'revealed' | 'finished'>(
    'guessing',
  )
  const [remaining, setRemaining] = useState(duree)
  const [reveal, setReveal] = useState<Reveal | null>(null)
  const [log, setLog] = useState<Resultat[]>([])
  const [round, setRound] = useState(1)
  const [roundErrors, setRoundErrors] = useState(0)

  const startRef = useRef(0)
  const answeredRef = useRef(false)
  const rafRef = useRef<number | null>(null)
  const handleAnswerRef = useRef<(nom: string | null) => void>(() => {})

  const carte = queue[index]

  // Construire (et mélanger) la file uniquement côté client après montage
  // afin d'éviter toute divergence d'hydratation liée à Math.random().
  useEffect(() => {
    setQueue(construireQueue(mode, filtre, cartes))
    setIndex(0)
    setPhase('guessing')
    setReveal(null)
    setReady(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, filtre])

  const titre = useMemo(() => {
    if (mode === 'categorie' && filtre)
      return `Catégorie : ${getCategorie(filtre as CategorieId)?.label ?? ''}`
    if (mode === 'pays' && filtre)
      return `Pays : ${getPays(filtre)?.nom ?? ''}`
    if (mode === 'examen') return 'Examen final chronométré'
    return 'Toutes les images'
  }, [mode, filtre])

  const handleAnswer = useCallback(
    (nom: string | null) => {
      if (answeredRef.current || !carte) return
      answeredRef.current = true
      if (rafRef.current) cancelAnimationFrame(rafRef.current)

      const tempsMs = Math.min(
        performance.now() - startRef.current,
        duree * 1000,
      )
      const timeout = nom === null
      const correct = !timeout && nom === carte.pays
      const bonus = correct && tempsMs < 3000
      const points = correct ? (bonus ? 150 : 100) : 0

      enregistrerResultat(carte.id, correct, tempsMs)
      setReveal({ correct, guess: nom, bonus, tempsMs, timeout })
      setLog((l) => [...l, { carte, correct, guess: nom, bonus, tempsMs, points }])
      if (!correct) setRoundErrors((e) => e + 1)
      setPhase('revealed')
    },
    [carte, duree, enregistrerResultat],
  )

  handleAnswerRef.current = handleAnswer

  // Timer (requestAnimationFrame pour un décompte fluide)
  useEffect(() => {
    if (phase !== 'guessing' || !carte) return
    answeredRef.current = false
    startRef.current = performance.now()
    setRemaining(duree)
    const dureeMs = duree * 1000

    const loop = (now: number) => {
      if (answeredRef.current) return
      const rem = (dureeMs - (now - startRef.current)) / 1000
      if (rem <= 0) {
        setRemaining(0)
        handleAnswerRef.current(null)
        return
      }
      setRemaining(rem)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [index, phase, carte, duree, round])

  const isLast = index === queue.length - 1
  const paysBoucleEchec = mode === 'pays' && isLast && roundErrors > 0

  const labelSuivant = paysBoucleEchec
    ? 'Recommencer le tour'
    : isLast
      ? 'Voir le résultat'
      : 'Image suivante'

  const next = () => {
    if (mode === 'pays' && isLast) {
      if (roundErrors === 0) {
        setPhase('finished')
        return
      }
      // Nouveau tour
      setQueue(construireQueue(mode, filtre, cartes))
      setIndex(0)
      setRoundErrors(0)
      setRound((r) => r + 1)
      setReveal(null)
      setPhase('guessing')
      return
    }
    if (isLast) {
      setPhase('finished')
      return
    }
    setIndex((i) => i + 1)
    setReveal(null)
    setPhase('guessing')
  }

  const rejouer = () => {
    setQueue(construireQueue(mode, filtre, cartes))
    setIndex(0)
    setLog([])
    setRound(1)
    setRoundErrors(0)
    setReveal(null)
    setPhase('guessing')
  }

  const score = log.reduce((n, r) => n + r.points, 0)
  const correctsSession = log.filter((r) => r.correct)
  const precision =
    log.length === 0
      ? 0
      : Math.round((correctsSession.length / log.length) * 100)
  const vitesseMoy =
    correctsSession.length === 0
      ? null
      : correctsSession.reduce((n, r) => n + r.tempsMs, 0) /
        correctsSession.length /
        1000

  if (!ready) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-muted border-t-primary" />
        <p className="mt-4 text-sm text-muted-foreground">
          Préparation de la séance…
        </p>
      </div>
    )
  }

  if (!carte && phase !== 'finished') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-muted-foreground">
          Aucune carte disponible pour ce mode.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
        >
          <Home className="size-4" /> Retour
        </Link>
      </div>
    )
  }

  // Écran de fin
  if (phase === 'finished') {
    const rates = log.filter((r) => !r.correct)
    const paysReussi = mode === 'pays'
    return (
      <main className="mx-auto max-w-2xl px-4 pb-20 pt-8">
        <div className="rounded-2xl border border-border bg-card p-6 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Trophy className="size-8" />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold">
            {paysReussi ? '5/5 — Pays maîtrisé !' : 'Session terminée'}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{titre}</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <BilanCase
              icon={<Zap className="size-5 text-primary" />}
              valeur={String(score)}
              label="Points"
            />
            <BilanCase
              icon={<Target className="size-5 text-success" />}
              valeur={`${precision}%`}
              label="Précision"
            />
            <BilanCase
              icon={<Gauge className="size-5 text-warning" />}
              valeur={vitesseMoy === null ? '—' : `${vitesseMoy.toFixed(1)}s`}
              label="Vitesse moy."
            />
          </div>

          {rates.length > 0 && (
            <div className="mt-6 text-left">
              <h2 className="mb-2 text-sm font-bold">
                À revoir ({rates.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {rates.map((r, i) => (
                  <span
                    key={`${r.carte.id}-${i}`}
                    className="flex items-center gap-1.5 rounded-lg border border-destructive/30 bg-destructive/10 px-2.5 py-1.5 text-xs"
                  >
                    <FlagBadge paysId={r.carte.paysId} className="size-4" />
                    {r.carte.pays}
                    <span className="text-muted-foreground">
                      · {getCategorie(r.carte.categorie).labelCourt}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={rejouer}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <RotateCcw className="size-4" /> Rejouer
            </button>
            <Link
              href="/progression"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 font-semibold transition-colors hover:border-primary/50"
            >
              <Target className="size-4" /> Voir ma progression
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 font-semibold transition-colors hover:border-primary/50"
            >
              <Home className="size-4" /> Accueil
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const revealed = phase === 'revealed'

  return (
    <main className="mx-auto max-w-3xl px-4 pb-20 pt-4">
      {/* HUD */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{titre}</p>
          <p className="font-mono text-xs text-muted-foreground">
            Image {index + 1}/{queue.length}
            {mode === 'pays' && ` · Tour ${round}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-mono text-lg font-bold leading-none">{score}</p>
            <p className="text-xs text-muted-foreground">points</p>
          </div>
          <Link
            href="/"
            className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-destructive/50 hover:text-destructive"
            aria-label="Quitter"
          >
            <X className="size-5" />
          </Link>
        </div>
      </div>

      {/* Barre de progression */}
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${((index + 1) / queue.length) * 100}%` }}
        />
      </div>

      {/* Scène */}
      <div className="relative">
        <GameStage carte={carte} revealed={revealed} />
        {!revealed && (
          <div className="absolute right-4 top-1/2 z-20 -translate-y-1/2">
            <div className="rounded-full bg-black/50 p-1 backdrop-blur-sm">
              <CountdownRing remaining={remaining} total={duree} />
            </div>
          </div>
        )}
      </div>

      {/* Interaction */}
      <div className="mt-5">
        {revealed && reveal ? (
          <RevealPanel
            carte={carte}
            correct={reveal.correct}
            guess={reveal.guess}
            bonus={reveal.bonus}
            tempsMs={reveal.tempsMs}
            timeout={reveal.timeout}
            onNext={next}
            labelSuivant={labelSuivant}
          />
        ) : (
          <div className="space-y-3">
            <CountryPicker onGuess={(nom) => handleAnswer(nom)} />
            <button
              onClick={() => handleAnswer(null)}
              className="w-full rounded-xl border border-border bg-background py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              Révéler la réponse
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

function BilanCase({
  icon,
  valeur,
  label,
}: {
  icon: React.ReactNode
  valeur: string
  label: string
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <div className="mb-1 flex justify-center">{icon}</div>
      <div className="font-mono text-xl font-bold">{valeur}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  )
}
