'use client'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { PlanTimeline } from '@/components/timeline/PlanTimeline'
import { cn } from '@/lib/utils'

export default function TimelinePage() {
  const { state, currentMonth, currentPhase } = useDemoData()

  const phaseVariant = {
    lifestyle: 'green',
    supplements: 'blue',
    glp1: 'orange',
    tapering: 'purple',
    maintenance: 'teal',
  }[currentPhase.type] as 'green' | 'blue' | 'orange' | 'purple' | 'teal'

  const keyEvents = state.timeline.events.filter(e => e.isKeyMoment)

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-slate-900">Journey Timeline</h1>
          <Badge variant={phaseVariant}>Month {currentMonth} · {currentPhase.label}</Badge>
        </div>

        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">14-Month Journey Overview</h2>
          <PlanTimeline />
        </Card>

        {/* Phase Details */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-3">Current Phase: {currentPhase.label}</h2>
          <div className={cn('rounded-xl p-4', currentPhase.bgColor, currentPhase.borderColor, 'border')}>
            <p className={cn('text-sm font-medium mb-2', currentPhase.textColor)}>{currentPhase.description}</p>
            <div className="grid grid-cols-2 gap-2">
              {currentPhase.keyActions.map((action) => (
                <div key={action} className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: currentPhase.accentHex }} />
                  {action}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* All 5 Phases Summary */}
        <Card>
          <h2 className="text-sm font-semibold text-slate-700 mb-3">All Phases</h2>
          <div className="space-y-3">
            {state.timeline.phases.map((phase) => {
              const isCompleted = currentMonth >= phase.endMonth
              const isActive = currentMonth >= phase.startMonth && currentMonth < phase.endMonth
              const isUpcoming = currentMonth < phase.startMonth
              return (
                <div
                  key={phase.id}
                  className={cn(
                    'flex items-center gap-4 p-3 rounded-xl border transition-all',
                    isActive ? `${phase.bgColor} ${phase.borderColor}` : 'bg-slate-50 border-slate-100',
                    isUpcoming && 'opacity-50',
                  )}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-sm bg-gradient-to-br"
                    style={{ background: `linear-gradient(135deg, ${phase.accentHex}, ${phase.accentHex}99)` }}>
                    {isCompleted ? '✓' : phase.startMonth + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900">{phase.label}</p>
                      {isActive && <span className="text-xs bg-white rounded-full px-2 py-0.5 border border-slate-200 font-medium text-blue-600">Active</span>}
                      {isCompleted && <span className="text-xs text-green-600 font-medium">✓ Complete</span>}
                    </div>
                    <p className="text-xs text-slate-500">Month {phase.startMonth}–{phase.endMonth}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-slate-400">{phase.keyActions[0]}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
