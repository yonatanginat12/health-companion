'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useDemoData } from '@/context/DemoContext'

const PRIMARY_TABS = [
  { href: '/today',    label: 'Today',    icon: '☀', activeIcon: '☀️' },
  { href: '/plan',     label: 'Plan',     icon: '📋', activeIcon: '📋' },
  { href: '/progress', label: 'Progress', icon: '📈', activeIcon: '📈' },
  { href: '/coaching', label: 'Coach',    icon: '🩺', activeIcon: '🩺' },
] as const

const MORE_ITEMS = [
  { href: '/timeline',  label: 'Timeline',  icon: '📅' },
  { href: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { href: '/glp1',      label: 'GLP-1',     icon: '💊' },
]

const PHASE_ACTIVE_COLORS: Record<string, string> = {
  lifestyle:   'text-green-600',
  supplements: 'text-blue-600',
  glp1:        'text-orange-600',
  tapering:    'text-purple-600',
  maintenance: 'text-teal-600',
}

export function BottomNav() {
  const pathname = usePathname()
  const [showMore, setShowMore] = useState(false)
  const { currentPhase, requiresCoaching, isOnGLP1, isTapering } = useDemoData()

  const activeColor = PHASE_ACTIVE_COLORS[currentPhase.type] ?? 'text-blue-600'
  const showGlp1 = isOnGLP1 || isTapering || currentPhase.type === 'maintenance'

  const isMoreActive = MORE_ITEMS.some(item => pathname === item.href || pathname.startsWith(item.href + '/'))

  return (
    <>
      {/* More drawer */}
      {showMore && (
        <>
          <div className="fixed inset-0 z-40 md:hidden" onClick={() => setShowMore(false)} />
          <div className="fixed bottom-16 left-0 right-0 z-50 md:hidden bg-white border-t border-slate-100 shadow-xl rounded-t-2xl px-4 py-3">
            <div className="grid grid-cols-3 gap-2">
              {MORE_ITEMS.map(({ href, label, icon }) => {
                if (href === '/glp1' && !showGlp1) return null
                const isActive = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setShowMore(false)}
                    className={cn(
                      'flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-colors',
                      isActive ? `${activeColor} bg-slate-50` : 'text-slate-500 hover:bg-slate-50'
                    )}
                  >
                    <span className="text-xl">{icon}</span>
                    <span className="text-xs font-medium">{label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </>
      )}

      {/* Bottom bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-slate-100 " style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <div className="flex items-stretch h-14">
          {PRIMARY_TABS.map(({ href, label, icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex-1 flex flex-col items-center justify-center gap-1 transition-colors relative',
                  isActive ? activeColor : 'text-slate-400'
                )}
              >
                {isActive && (
                  <span className={`absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full ${currentPhase.accentHex ? '' : 'bg-blue-500'}`}
                    style={{ backgroundColor: currentPhase.accentHex }} />
                )}
                <span className="text-xl leading-none">{icon}</span>
                <span className="text-xs font-medium leading-none">{label}</span>
                {label === 'Coach' && requiresCoaching && (
                  <span className="absolute top-2 right-4 w-2 h-2 rounded-full bg-orange-500" />
                )}
              </Link>
            )
          })}

          {/* More button */}
          <button
            onClick={() => setShowMore(!showMore)}
            className={cn(
              'flex-1 flex flex-col items-center justify-center gap-1 transition-colors',
              isMoreActive || showMore ? activeColor : 'text-slate-400'
            )}
          >
            <span className="text-xl leading-none">···</span>
            <span className="text-xs font-medium leading-none">More</span>
          </button>
        </div>
      </nav>
    </>
  )
}
