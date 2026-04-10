'use client'
import { useState } from 'react'
import { useDemoData } from '@/context/DemoContext'
import { EXERCISE_ROTATION, HIIT_DAY } from '@/data/meal-plan'
import { cn } from '@/lib/utils'

const TYPE_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  walk:     { bg: 'bg-green-50',  text: 'text-green-700',  border: 'border-green-200',  dot: 'bg-green-500' },
  strength: { bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200',   dot: 'bg-blue-500' },
  hiit:     { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  rest:     { bg: 'bg-slate-50',  text: 'text-slate-600',  border: 'border-slate-200',  dot: 'bg-slate-400' },
}

export function TodayExercise() {
  const { currentMonth } = useDemoData()
  const [expanded, setExpanded] = useState(false)

  const dayIndex = currentMonth % EXERCISE_ROTATION.length
  let exercise = EXERCISE_ROTATION[dayIndex]
  if (currentMonth >= 3 && dayIndex === 2) exercise = HIIT_DAY

  const colors = TYPE_COLORS[exercise.type]

  return (
    <section className="mb-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn('w-full rounded-2xl border p-4 text-left transition-colors', colors.bg, colors.border)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-xl shrink-0">
            {exercise.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-base leading-none">🏃</span>
              <span className="font-semibold text-slate-900 text-sm">Move</span>
            </div>
            <p className={cn('font-bold text-base leading-tight', colors.text)}>
              {exercise.title} · <span className="font-semibold">{exercise.duration}</span>
            </p>
          </div>
          <span className={cn('text-xs font-medium shrink-0', colors.text, 'opacity-60')}>
            {expanded ? '▲' : '▼'}
          </span>
        </div>

        {expanded && (
          <div className="mt-3 pt-3 border-t border-white/60 space-y-1.5">
            <p className="text-xs text-slate-500 mb-2">{exercise.subtitle} · {exercise.intensity}</p>
            {exercise.details.map((detail, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className={cn('w-1.5 h-1.5 rounded-full mt-1.5 shrink-0', colors.dot)} />
                <p className="text-sm text-slate-600 leading-snug">{detail}</p>
              </div>
            ))}
          </div>
        )}
      </button>
    </section>
  )
}
