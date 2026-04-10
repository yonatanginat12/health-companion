'use client'
import { cn } from '@/lib/utils'
import type { PlanItem } from '@/types/health'

const CATEGORY_STYLES = {
  diet: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', icon: '🥗' },
  exercise: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: '🏃' },
  sleep: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', icon: '😴' },
  habit: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', icon: '✨' },
  supplement: { bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-700', icon: '💊' },
  medication: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', icon: '⚕️' },
}

interface PlanCardProps {
  item: PlanItem
}

export function PlanCard({ item }: PlanCardProps) {
  const style = CATEGORY_STYLES[item.category]

  return (
    <div className={cn('rounded-xl border p-3 transition-all', style.bg, style.border)}>
      <div className="flex items-start gap-2.5">
        <span className="text-lg mt-0.5">{style.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className={cn('text-sm font-semibold', style.text)}>{item.title}</p>
            {item.isAIRecommended && (
              <span className="text-xs bg-white/80 text-slate-500 px-1.5 py-0.5 rounded-full border border-slate-200">✨ AI</span>
            )}
          </div>
          <p className="text-xs text-slate-600 mt-0.5">{item.description}</p>
          <p className="text-xs text-slate-400 mt-1">📅 {item.frequency}</p>
          {item.details && item.details.length > 0 && (
            <ul className="mt-1.5 space-y-0.5">
              {item.details.slice(0, 3).map((d, i) => (
                <li key={i} className="text-xs text-slate-500 flex items-start gap-1">
                  <span className="text-slate-300 mt-0.5">•</span>{d}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
