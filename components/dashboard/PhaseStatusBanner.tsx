'use client'
import { useDemoData } from '@/context/DemoContext'
import { cn } from '@/lib/utils'

export function PhaseStatusBanner() {
  const { currentPhase, currentMonth, weightLostKg, weightToGoKg, weightProgressPercent } = useDemoData()

  return (
    <div className={cn('rounded-2xl border p-4 mb-5', currentPhase.bgColor, currentPhase.borderColor)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={cn('text-xs font-semibold uppercase tracking-wide mb-1', currentPhase.textColor)}>
            Month {currentMonth} · {currentPhase.label}
          </p>
          <p className="text-sm text-slate-700">{currentPhase.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {currentPhase.keyActions.slice(0, 2).map((a) => (
              <span key={a} className="text-xs bg-white/60 text-slate-600 px-2 py-0.5 rounded-full border border-white/80">{a}</span>
            ))}
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-2xl font-bold text-slate-900">-{weightLostKg}<span className="text-sm font-normal text-slate-500">kg</span></p>
          <p className="text-xs text-slate-500">{weightProgressPercent}% to goal</p>
          {weightToGoKg > 0 && <p className="text-xs text-slate-400">{weightToGoKg}kg to go</p>}
          {weightToGoKg <= 0 && <p className="text-xs text-green-600 font-semibold">🎉 Goal reached!</p>}
        </div>
      </div>
    </div>
  )
}
