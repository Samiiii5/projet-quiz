'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Globe, ImageIcon, Play, LayoutGrid } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStore } from '@/lib/store'

const LIENS = [
  { href: '/', label: 'Accueil', icon: Globe },
  { href: '/bibliotheque', label: 'Bibliothèque', icon: ImageIcon },
  { href: '/jeu', label: 'Entraînement', icon: Play },
  { href: '/progression', label: 'Progression', icon: LayoutGrid },
]

export function SiteNav() {
  const pathname = usePathname()
  const { nbImages } = useStore()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Globe className="size-5" />
          </span>
          <span className="hidden text-sm font-bold tracking-tight sm:inline">
            Devine le Pays
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {LIENS.map((lien) => {
            const actif =
              lien.href === '/'
                ? pathname === '/'
                : pathname.startsWith(lien.href)
            const Icon = lien.icon
            return (
              <Link
                key={lien.href}
                href={lien.href}
                className={cn(
                  'flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors',
                  actif
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <Icon className="size-4" />
                <span className="hidden md:inline">{lien.label}</span>
              </Link>
            )
          })}
        </nav>

        <span className="hidden shrink-0 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground sm:inline">
          {nbImages}/60
        </span>
      </div>
    </header>
  )
}
