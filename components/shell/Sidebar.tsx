'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useDemoData } from '@/context/DemoContext'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'

const NAV_ITEMS = [
  { href: '/today',     label: 'Today',     icon: '☀️' },
  { href: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { href: '/plan', label: 'My Plan', icon: '📋' },
  { href: '/timeline', label: 'Timeline', icon: '📅' },
  { href: '/progress', label: 'Progress', icon: '📈' },
  { href: '/coaching', label: 'Coaching', icon: '🩺' },
]

const GLP1_ITEM = { href: '/glp1', label: 'GLP-1 Track', icon: '💊' }

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { state, currentPhase, isOnGLP1, isTapering, requiresCoaching, weightLostKg } = useDemoData()
  const showGlp1 = isOnGLP1 || isTapering || currentPhase.type === 'maintenance'

  const phaseVariant = {
    lifestyle: 'green',
    supplements: 'blue',
    glp1: 'orange',
    tapering: 'purple',
    maintenance: 'teal',
  }[currentPhase.type] as 'green' | 'blue' | 'orange' | 'purple' | 'teal'

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-60 bg-white border-r border-slate-100 flex-col z-40">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">H</div>
          <span className="font-bold text-slate-900 text-sm">HealthPath</span>
        </div>
      </div>

      {/* User Profile */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3 mb-3">
          <Avatar initials={state.profile.avatarInitials} size="md" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">{state.profile.name}</p>
            <p className="text-xs text-slate-500">{state.profile.age}yo · {state.profile.sex}</p>
          </div>
        </div>
        <Badge variant={phaseVariant} className="text-xs w-full justify-center">
          {currentPhase.label}
        </Badge>
        {weightLostKg > 0 && (
          <div className="mt-2 text-center">
            <span className="text-xs text-slate-500">Lost </span>
            <span className="text-xs font-bold text-green-600">-{weightLostKg}kg</span>
            <span className="text-xs text-slate-500"> so far</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-150',
              pathname === href || pathname.startsWith(href + '/')
                ? 'bg-blue-50 text-blue-700 font-medium'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
            )}
          >
            <span className="text-base">{icon}</span>
            <span>{label}</span>
            {label === 'Coaching' && requiresCoaching && (
              <span className="ml-auto w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            )}
          </Link>
        ))}
        {showGlp1 && (
          <Link
            href={GLP1_ITEM.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-150',
              pathname === GLP1_ITEM.href
                ? 'bg-orange-50 text-orange-700 font-medium'
                : 'text-slate-600 hover:bg-orange-50 hover:text-orange-700',
            )}
          >
            <span className="text-base">{GLP1_ITEM.icon}</span>
            <span>{GLP1_ITEM.label}</span>
            <span className="ml-auto w-2 h-2 rounded-full bg-orange-500" />
          </Link>
        )}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-100 space-y-2">
        <p className="text-xs text-slate-400 text-center">Demo Mode · All data is fictional</p>
        <button
          onClick={() => {
            localStorage.removeItem('hc_onboarding_done')
            router.push('/onboarding')
          }}
          className="w-full text-xs text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg py-1.5 transition-colors cursor-pointer"
        >
          ↺ Restart Onboarding
        </button>
      </div>
    </aside>
  )
}
