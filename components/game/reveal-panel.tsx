'use client'

import { Check, X, Clock, Zap, ArrowRight } from 'lucide-react'
import type { CarteImage } from '@/lib/data'
import { FlagBadge } from '@/components/flag-badge'
import { cn } from '@/lib/utils'

export function RevealPanel({
  carte,
  correct,
  guess,
  bonus,
  tempsMs,
  timeout,
  onNext,
  labelSuivant,
}: {
  carte: CarteImage
  correct: boolean
  guess: string | null
  bonus: boolean
  tempsMs: number
  timeout: boolean
  onNext: () => void
  labelSuivant: string
}) {
  return (
    <div
      className={cn(
        'animate-in fade-in slide-in-from-bottom-2 rounded-2xl border p-5 duration-300',
        correct
          ? 'border-success/40 bg-success/10'
          : 'border-destructive/40 bg-destructive/10',
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <span
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-full text-white',
              correct ? 'bg-success' : 'bg-destructive',
            )}
          >
            {correct ? <Check className="size-5" /> : <X className="size-5" />}
          </span>
          <div>
            <p
              className={cn(
                'text-sm font-bold',
                correct ? 'text-success' : 'text-destructive',
              )}
            >
              {correct
                ? bonus
                  ? 'Excellent — réponse éclair !'
                  : 'Bonne réponse !'
                : timeout
                  ? 'Temps écoulé'
                  : 'Mauvaise réponse'}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <FlagBadge paysId={carte.paysId} className="size-7" />
              <span className="text-2xl font-extrabold tracking-tight">
                {carte.pays}
              </span>
            </div>
            {!correct && guess && (
              <p className="mt-1 text-xs text-muted-foreground">
                Votre réponse : {guess}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-card px-2.5 py-1.5 font-mono">
            <Clock className="size-4 text-muted-foreground" />
            {(tempsMs / 1000).toFixed(1)}s
          </span>
          {bonus && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary/15 px-2.5 py-1.5 font-mono text-primary">
              <Zap className="size-4" />
              +50
            </span>
          )}
        </div>
      </div>

      <p className="mt-4 text-pretty text-sm leading-relaxed text-foreground/90">
        {carte.explication}
      </p>

      <button
        onClick={onNext}
        autoFocus
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
      >
        {labelSuivant}
        <ArrowRight className="size-4" />
      </button>
    </div>
  )
}
