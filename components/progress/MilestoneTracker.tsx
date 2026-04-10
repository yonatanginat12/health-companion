'use client'
import { useDemoData } from '@/context/DemoContext'
import { cn } from '@/lib/utils'

const MILESTONES = [
  { month: 0, title: 'Plan activated', icon: '🚀' },
  { month: 1, title: '-1.2kg first month', icon: '⚖' },
  { month: 3, title: 'Supplements added', icon: '💊' },
  { month: 3, title: 'First coaching session', icon: '🩺' },
  { month: 5, title: 'Blood pressure improving', icon: '❤️' },
  { month: 6, title: 'GLP-1 therapy started', icon: '⚕️' },
  { month: 8, title: 'Cholesterol below 200', icon: '🩸' },
  { month: 9, title: 'BP normalized', icon: '✅' },
  { month: 10, title: '-17kg achieved! Taper begins', icon: '📉' },
  { month: 12, title: 'GLP-1 fully stopped', icon: '🎯' },
  { month: 14, title: 'All goals achieved!', icon: '🏆' },
]

export function MilestoneTracker() {
  const { currentMonth } = useDemoData()

  return (
    <div className="space-y-2">
      {MILESTONES.map((m, i) => {
        const achieved = currentMonth >= m.month
        const isNext = !achieved && (i === 0 || currentMonth >= MILESTONES[i - 1]?.month)
        return (
          <div
            key={i}
            className={cn(
              'flex items-center gap-3 p-3 rounded-xl border transition-all',
              achieved ? 'bg-green-50 border-green-200' : isNext ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-100 opacity-50',
            )}
          >
            <span className="text-lg w-8 text-center">{m.icon}</span>
            <div className="flex-1">
              <p className={cn('text-sm font-medium', achieved ? 'text-green-800' : 'text-slate-600')}>{m.title}</p>
              <p className="text-xs text-slate-400">Month {m.month}</p>
            </div>
            {achieved && <span className="text-green-500 text-lg">✓</span>}
            {isNext && !achieved && <span className="text-blue-400 text-xs font-medium">Next</span>}
          </div>
        )
      })}
    </div>
  )
}
