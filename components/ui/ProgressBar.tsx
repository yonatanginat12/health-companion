import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number // 0-100
  max?: number
  color?: string
  className?: string
  showLabel?: boolean
  label?: string
  height?: 'xs' | 'sm' | 'md'
}

export function ProgressBar({ value, max = 100, color = 'bg-blue-600', className, showLabel, label, height = 'sm' }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  const heights = { xs: 'h-1', sm: 'h-2', md: 'h-3' }
  return (
    <div className={cn('w-full', className)}>
      {(showLabel || label) && (
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className={cn('w-full bg-slate-100 rounded-full overflow-hidden', heights[height])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
