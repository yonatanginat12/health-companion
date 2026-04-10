'use client'
import { MonthScrubber } from './MonthScrubber'
import { useDemoData } from '@/context/DemoContext'
import { Avatar } from '@/components/ui/Avatar'

export function TopBar() {
  const { state } = useDemoData()

  return (
    <header className="fixed top-0 left-0 md:left-60 right-0 h-14 md:h-16 bg-white border-b border-slate-100 z-30 flex items-center px-4 md:px-6 gap-4 md:gap-6">
      {/* Demo label */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="px-2 py-1 bg-amber-50 border border-amber-200 rounded-lg">
          <span className="text-xs font-semibold text-amber-700">DEMO</span>
        </div>
        <span className="text-xs text-slate-500 hidden sm:block">Slide to explore Alex's journey</span>
      </div>

      {/* Scrubber — center */}
      <div className="flex-1 flex justify-center">
        <MonthScrubber />
      </div>

      {/* User */}
      <div className="flex items-center gap-2 shrink-0">
        <Avatar initials={state.profile.avatarInitials} size="sm" />
        <span className="text-sm font-medium text-slate-700 hidden md:block">{state.profile.name}</span>
      </div>
    </header>
  )
}
