'use client'
import { useDemoData } from '@/context/DemoContext'
import { cn } from '@/lib/utils'

const KEY_MONTHS = [
  { month: 0, label: 'Start' },
  { month: 3, label: 'Supp.' },
  { month: 6, label: 'GLP-1' },
  { month: 10, label: 'Taper' },
  { month: 14, label: 'Goal' },
]

const PHASE_COLORS = [
  { start: 0, end: 3, color: '#22c55e' },
  { start: 3, end: 6, color: '#3b82f6' },
  { start: 6, end: 10, color: '#f97316' },
  { start: 10, end: 12, color: '#a855f7' },
  { start: 12, end: 14, color: '#14b8a6' },
]

export function MonthScrubber() {
  const { currentMonth, setCurrentMonth, currentPhase } = useDemoData()
  const pct = (currentMonth / 14) * 100

  const currentColor = PHASE_COLORS.find(p => currentMonth >= p.start && currentMonth < p.end)?.color
    ?? PHASE_COLORS[PHASE_COLORS.length - 1].color

  return (
    <div className="flex flex-col gap-1 min-w-0 w-full max-w-xs">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-medium" style={{ color: currentColor }}>Month {currentMonth}</span>
        <span className="truncate text-right max-w-32">{currentPhase.label}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={0}
          max={14}
          step={1}
          value={currentMonth}
          onChange={(e) => setCurrentMonth(Number(e.target.value))}
          className="scrubber w-full"
          style={{
            background: `linear-gradient(to right, ${currentColor} 0%, ${currentColor} ${pct}%, #e2e8f0 ${pct}%, #e2e8f0 100%)`,
          }}
        />
        {/* Key moment ticks */}
        <div className="absolute top-full mt-0.5 w-full flex">
          {KEY_MONTHS.map(({ month, label }) => (
            <div
              key={month}
              className="absolute flex flex-col items-center"
              style={{ left: `${(month / 14) * 100}%`, transform: 'translateX(-50%)' }}
            >
              <div className={cn('w-0.5 h-1.5 rounded-full', currentMonth >= month ? 'bg-slate-400' : 'bg-slate-200')} />
              <span className={cn('text-[9px] mt-0.5 whitespace-nowrap', currentMonth === month ? 'font-semibold text-slate-700' : 'text-slate-400')}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="h-4" /> {/* space for ticks */}
    </div>
  )
}
