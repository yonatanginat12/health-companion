import { cn } from '@/lib/utils'
import type { CoachingSession } from '@/types/health'

const TYPE_LABELS = {
  initial: 'Initial Consultation',
  check_in: 'Check-In Session',
  crisis: 'Urgent Session',
  milestone: 'Milestone Review',
  routine: 'Routine Session',
}

interface SessionCardProps {
  session: CoachingSession
}

export function SessionCard({ session }: SessionCardProps) {
  const isCompleted = session.status === 'completed'
  const isScheduled = session.status === 'scheduled'

  return (
    <div className={cn(
      'rounded-xl border p-3.5 transition-all',
      isCompleted ? 'bg-slate-50 border-slate-100' : isScheduled ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200',
    )}>
      <div className="flex items-start gap-3">
        <div className={cn(
          'w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0',
          isCompleted ? 'bg-slate-200 text-slate-500' : isScheduled ? 'bg-green-200 text-green-700' : 'bg-blue-200 text-blue-700',
        )}>
          {isCompleted ? '✓' : isScheduled ? '📅' : '⏳'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 justify-between">
            <p className="text-sm font-semibold text-slate-900">{TYPE_LABELS[session.type]}</p>
            {session.isMandatory && <span className="text-xs bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full border border-orange-200">Mandatory</span>}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Month {session.month} · {new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {session.durationMin} min
          </p>
          <p className="text-xs text-slate-600 mt-1.5">{session.agenda}</p>
          {session.notes && (
            <div className="mt-2 p-2 bg-white rounded-lg border border-slate-100">
              <p className="text-xs text-slate-500 italic">{session.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
