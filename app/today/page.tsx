'use client'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { TodayHeader } from '@/components/today/TodayHeader'
import { TodayExercise } from '@/components/today/TodayExercise'
import { TodayMeals } from '@/components/today/TodayMeals'
import { RecommendationAlert } from '@/components/dashboard/RecommendationAlert'

function TodayTake() {
  const { currentMonth, isOnGLP1, isOnSupplements } = useDemoData()
  if (currentMonth < 3) return null

  const items = [
    ...(isOnSupplements ? [
      { emoji: '💊', name: 'Berberine 500mg', when: 'With each meal' },
      { emoji: '🐟', name: 'Omega-3 2g',      when: 'With dinner' },
    ] : []),
    ...(isOnGLP1 ? [
      { emoji: '💉', name: 'Semaglutide',     when: 'Weekly · Sundays' },
    ] : []),
  ]

  return (
    <section className="mb-3">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex items-center gap-2 px-4 pt-3.5 pb-2">
          <span className="text-base">💊</span>
          <span className="font-semibold text-slate-900 text-sm">Take</span>
        </div>
        <div className="divide-y divide-slate-50">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-2.5">
              <span className="text-lg shrink-0">{item.emoji}</span>
              <span className="text-sm font-medium text-slate-900 flex-1">{item.name}</span>
              <span className="text-xs text-slate-400 shrink-0">{item.when}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BedtimeStrip() {
  return (
    <p className="text-xs text-slate-400 text-center pt-1 pb-2">
      🌙 Lights out at 10:30 pm · No screens after 9:30 pm
    </p>
  )
}

export default function TodayPage() {
  return (
    <AppShell>
      <div className="max-w-lg mx-auto">
        <RecommendationAlert />
        <TodayHeader />
        <TodayExercise />
        <TodayMeals />
        <TodayTake />
        <BedtimeStrip />
      </div>
    </AppShell>
  )
}
