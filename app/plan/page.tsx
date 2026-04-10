'use client'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { PlanCard } from '@/components/plan/PlanCard'
import { PlanTimeline } from '@/components/timeline/PlanTimeline'
import { cn } from '@/lib/utils'

const SECTION_LABELS: Record<string, string> = {
  diet: 'Diet',
  exercise: 'Exercise',
  sleep: 'Sleep & Habits',
  supplement: 'Supplements',
  medication: 'Medication',
}
const SECTION_ORDER = ['diet', 'exercise', 'sleep', 'supplement', 'medication']

const PHASE_VARIANT: Record<string, 'green' | 'blue' | 'orange' | 'purple' | 'teal'> = {
  lifestyle: 'green',
  supplements: 'blue',
  glp1: 'orange',
  tapering: 'purple',
  maintenance: 'teal',
}

export default function PlanPage() {
  const { state, currentMonth, currentPhase } = useDemoData()

  const activePlan = state.plan.filter(
    (item) => item.startMonth <= currentMonth && (!item.endMonth || item.endMonth > currentMonth)
  )

  const grouped = activePlan.reduce<Record<string, typeof activePlan>>((acc, item) => {
    const key = item.category
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {})

  const phaseVariant = PHASE_VARIANT[currentPhase.type] ?? 'green'

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-slate-900">My Health Plan</h1>
          <Badge variant={phaseVariant}>Month {currentMonth} · {currentPhase.label}</Badge>
        </div>

        {/* Timeline strip */}
        <Card className="mb-5 overflow-hidden">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">14-Month Roadmap</h2>
          <PlanTimeline />
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Active plan items — takes 3/5 */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h2 className="text-sm font-semibold text-slate-700 mb-3">Active Plan — Month {currentMonth}</h2>
              {activePlan.length === 0 ? (
                <Card>
                  <p className="text-sm text-slate-500 text-center py-8">No active plan items yet.</p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {SECTION_ORDER.filter((cat) => grouped[cat]?.length > 0).map((cat) => (
                    <div key={cat}>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 px-1">
                        {SECTION_LABELS[cat]}
                      </p>
                      <div className="space-y-2">
                        {grouped[cat].map((item) => (
                          <PlanCard key={item.id} item={item} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Phase overview — takes 2/5 */}
          <div className="lg:col-span-2 space-y-3">
            {/* Current phase detail */}
            <div>
              <h2 className="text-sm font-semibold text-slate-700 mb-3">Current Phase</h2>
              <div className={cn('rounded-xl border p-4', currentPhase.bgColor, currentPhase.borderColor)}>
                <p className={cn('text-sm font-semibold mb-2', currentPhase.textColor)}>{currentPhase.label}</p>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">{currentPhase.description}</p>
                <div className="space-y-1.5">
                  {currentPhase.keyActions.map((action) => (
                    <div key={action} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: currentPhase.accentHex }} />
                      <p className="text-xs text-slate-700">{action}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* All phases list */}
            <div>
              <h2 className="text-sm font-semibold text-slate-700 mb-3">All Phases</h2>
              <div className="space-y-2">
                {state.timeline.phases.map((phase) => {
                  const isCompleted = currentMonth >= phase.endMonth
                  const isActive = currentMonth >= phase.startMonth && currentMonth < phase.endMonth
                  const isUpcoming = currentMonth < phase.startMonth
                  return (
                    <div
                      key={phase.id}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-xl border',
                        isActive ? `${phase.bgColor} ${phase.borderColor}` : 'bg-slate-50 border-slate-100',
                        isUpcoming && 'opacity-40',
                      )}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white text-xs font-bold"
                        style={{ background: `linear-gradient(135deg, ${phase.accentHex}, ${phase.accentHex}aa)` }}
                      >
                        {isCompleted ? '✓' : phase.startMonth}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-semibold text-slate-900">{phase.label}</p>
                          {isActive && <span className="text-xs text-blue-600 font-medium">· Active</span>}
                          {isCompleted && <span className="text-xs text-green-600 font-medium">· Done</span>}
                        </div>
                        <p className="text-xs text-slate-400">Mo {phase.startMonth}–{phase.endMonth}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
