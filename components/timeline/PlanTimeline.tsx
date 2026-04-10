'use client'
import { useState } from 'react'
import { useDemoData } from '@/context/DemoContext'
import { cn } from '@/lib/utils'
import type { TimelineEvent } from '@/types/health'

const TOTAL_MONTHS = 14
const MONTHS_PER_PX = 1

function outcomeColor(outcome?: string) {
  switch (outcome) {
    case 'positive': return '#10b981'
    case 'concern': return '#f59e0b'
    case 'intervention': return '#f97316'
    default: return '#94a3b8'
  }
}

export function PlanTimeline() {
  const { state, currentMonth, setCurrentMonth } = useDemoData()
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null)
  const phases = state.timeline.phases
  const events = state.timeline.events

  return (
    <div className="space-y-4">
      {/* Phase bars */}
      <div className="relative overflow-x-auto pb-8">
        <div className="min-w-[700px]">
          {/* Month labels */}
          <div className="flex mb-2">
            {Array.from({ length: TOTAL_MONTHS + 1 }).map((_, i) => (
              <div key={i} className="flex-1 text-center text-xs text-slate-400">
                {i % 2 === 0 ? `M${i}` : ''}
              </div>
            ))}
          </div>

          {/* Phase bars */}
          <div className="relative h-10 flex rounded-xl overflow-hidden border border-slate-200">
            {phases.map((phase) => {
              const widthPct = ((phase.endMonth - phase.startMonth) / TOTAL_MONTHS) * 100
              const isActive = currentMonth >= phase.startMonth && currentMonth < phase.endMonth
              return (
                <div
                  key={phase.id}
                  className={cn(
                    'relative flex items-center justify-center text-xs font-semibold transition-all duration-300',
                    `bg-gradient-to-r ${phase.colorFrom} ${phase.colorTo}`,
                    isActive ? 'opacity-100' : 'opacity-60',
                  )}
                  style={{ width: `${widthPct}%` }}
                >
                  <span className="text-white drop-shadow-sm truncate px-1">{phase.label}</span>
                </div>
              )
            })}
          </div>

          {/* Events row */}
          <div className="relative h-8 mt-1">
            {events.map((event) => {
              const leftPct = (event.month / TOTAL_MONTHS) * 100
              const isPast = event.month <= currentMonth
              return (
                <button
                  key={event.id}
                  onClick={() => setSelectedEvent(selectedEvent?.id === event.id ? null : event)}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                  style={{ left: `${leftPct}%` }}
                  title={event.title}
                >
                  <div
                    className={cn(
                      'rounded-full border-2 border-white shadow',
                      event.isKeyMoment ? 'w-4 h-4' : 'w-2.5 h-2.5',
                      !isPast && 'opacity-40',
                    )}
                    style={{ backgroundColor: outcomeColor(event.outcome) }}
                  />
                </button>
              )
            })}
            {/* Current month indicator */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-blue-500 opacity-80 transition-all duration-300"
              style={{ left: `${(currentMonth / TOTAL_MONTHS) * 100}%` }}
            />
          </div>

          {/* Month scrubber hint */}
          <div className="relative h-2 mt-1">
            <input
              type="range"
              min={0}
              max={14}
              value={currentMonth}
              onChange={(e) => setCurrentMonth(Number(e.target.value))}
              className="scrubber w-full absolute inset-0"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(currentMonth/14)*100}%, #e2e8f0 ${(currentMonth/14)*100}%, #e2e8f0 100%)`
              }}
            />
          </div>
        </div>
      </div>

      {/* Selected event detail */}
      {selectedEvent && (
        <div className={cn(
          'rounded-2xl border p-4 transition-all',
          selectedEvent.outcome === 'positive' ? 'bg-green-50 border-green-200' :
          selectedEvent.outcome === 'concern' ? 'bg-yellow-50 border-yellow-200' :
          selectedEvent.outcome === 'intervention' ? 'bg-orange-50 border-orange-200' :
          'bg-slate-50 border-slate-200'
        )}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Month {selectedEvent.month}</p>
              <p className="font-semibold text-slate-900">{selectedEvent.title}</p>
              <p className="text-sm text-slate-600 mt-1">{selectedEvent.description}</p>
              {selectedEvent.metrics && (
                <div className="flex gap-3 mt-2 flex-wrap">
                  {selectedEvent.metrics.weightKg && <span className="text-xs bg-white rounded-full px-2 py-0.5 border border-slate-200">⚖ {selectedEvent.metrics.weightKg}kg</span>}
                  {selectedEvent.metrics.cholesterolTotal && <span className="text-xs bg-white rounded-full px-2 py-0.5 border border-slate-200">🩸 Chol: {selectedEvent.metrics.cholesterolTotal}</span>}
                  {selectedEvent.metrics.glucoseFasting && <span className="text-xs bg-white rounded-full px-2 py-0.5 border border-slate-200">🍬 Glucose: {selectedEvent.metrics.glucoseFasting}</span>}
                </div>
              )}
            </div>
            <button onClick={() => setSelectedEvent(null)} className="text-slate-400 hover:text-slate-600 text-xl cursor-pointer">×</button>
          </div>
        </div>
      )}
    </div>
  )
}
