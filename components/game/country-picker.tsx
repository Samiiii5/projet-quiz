'use client'

import { useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { PAYS } from '@/lib/store'
import { FlagBadge } from '@/components/flag-badge'
import { cn } from '@/lib/utils'

function normaliser(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export function CountryPicker({
  onGuess,
  disabled,
}: {
  onGuess: (nom: string) => void
  disabled?: boolean
}) {
  const [q, setQ] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const suggestions = useMemo(() => {
    const nq = normaliser(q)
    if (!nq) return PAYS
    return PAYS.filter((p) => normaliser(p.nom).includes(nq))
  }, [q])

  const valider = (nom: string) => {
    if (disabled) return
    onGuess(nom)
    setQ('')
  }

  return (
    <div className="w-full">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          ref={inputRef}
          type="text"
          value={q}
          disabled={disabled}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === 'Enter' &&
              !e.nativeEvent.isComposing &&
              e.keyCode !== 229 &&
              suggestions.length > 0
            ) {
              valider(suggestions[0].nom)
            }
          }}
          placeholder="Tapez ou choisissez le pays…"
          className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-3 text-sm outline-none focus:border-primary disabled:opacity-50"
          autoComplete="off"
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {suggestions.map((p) => (
          <button
            key={p.id}
            onClick={() => valider(p.nom)}
            disabled={disabled}
            className={cn(
              'flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-2 text-left text-xs font-medium transition-colors',
              'hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-40',
            )}
          >
            <FlagBadge paysId={p.id} className="size-4 shrink-0" />
            <span className="truncate">{p.nom}</span>
          </button>
        ))}
        {suggestions.length === 0 && (
          <p className="col-span-full py-2 text-center text-xs text-muted-foreground">
            Aucun des 12 pays ne correspond.
          </p>
        )}
      </div>
    </div>
  )
}
