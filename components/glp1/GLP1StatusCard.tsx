'use client'
import { useDemoData } from '@/context/DemoContext'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function GLP1StatusCard() {
  const { state, currentMonth, isTapering, currentPhase } = useDemoData()
  const glp1 = state.glp1
  if (!glp1) return null

  const currentWeekData = glp1.weeklySchedule.find(w => w.month === currentMonth)
    ?? glp1.weeklySchedule.filter(w => w.month <= currentMonth).at(-1)

  const currentDose = currentWeekData?.doseMg ?? 0
  const isCompleted = currentMonth >= glp1.projectedEndMonth

  return (
    <div className={cn(
      'rounded-2xl border p-5',
      isCompleted ? 'bg-green-50 border-green-200' : isTapering ? 'bg-purple-50 border-purple-200' : 'bg-orange-50 border-orange-200',
    )}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">💊</span>
            <div>
              <p className="font-bold text-slate-900">{glp1.medication}</p>
              <p className="text-sm text-slate-500">{glp1.brand} · Weekly injection</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Badge variant={isCompleted ? 'green' : isTapering ? 'purple' : 'orange'}>
              {isCompleted ? '✓ Completed' : isTapering ? 'Tapering' : 'Active'}
            </Badge>
            <span className="text-sm text-slate-600">Injection day: {glp1.injectionDay}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-slate-900">{currentDose}<span className="text-base font-normal text-slate-500">mg</span></p>
          <p className="text-xs text-slate-500">Current dose</p>
          <p className="text-xs text-slate-400 mt-0.5">Max: {glp1.maxDoseMg}mg</p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-white/60">
        <p className="text-xs font-semibold text-slate-600 mb-1.5">Reported side effects:</p>
        <div className="flex flex-wrap gap-1">
          {glp1.sideEffects.map((s) => (
            <span key={s} className="text-xs bg-white/80 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">{s}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
