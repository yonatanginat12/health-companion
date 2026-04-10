'use client'
import { useDemoData } from '@/context/DemoContext'
import { cn } from '@/lib/utils'

export function RecommendationAlert() {
  const { recommendationAlert } = useDemoData()
  if (!recommendationAlert) return null

  const styles = {
    supplement: 'bg-blue-50 border-blue-200 text-blue-800',
    glp1: 'bg-orange-50 border-orange-200 text-orange-800',
    taper: 'bg-purple-50 border-purple-200 text-purple-800',
  }

  const icons = { supplement: '💊', glp1: '⚕️', taper: '📉' }
  const titles = {
    supplement: 'Supplements Recommended',
    glp1: 'GLP-1 Therapy Recommended',
    taper: 'Ready to Taper GLP-1',
  }

  return (
    <div className={cn('rounded-2xl border p-4 mb-5', styles[recommendationAlert.type])}>
      <div className="flex items-start gap-3">
        <span className="text-2xl">{icons[recommendationAlert.type]}</span>
        <div>
          <p className="font-semibold text-sm mb-1">{titles[recommendationAlert.type]}</p>
          <p className="text-sm opacity-90">{recommendationAlert.message}</p>
        </div>
      </div>
    </div>
  )
}
