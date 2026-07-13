import { Suspense } from 'react'
import { GameClient } from '@/components/game/game-client'

export default function JeuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted-foreground">
          Chargement de l&apos;entraînement…
        </div>
      }
    >
      <GameClient />
    </Suspense>
  )
}
