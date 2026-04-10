import { cn } from '@/lib/utils'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { Coach } from '@/types/health'

const SPECIALTY_LABELS: Record<string, string> = {
  nutrition: 'Nutrition',
  fitness: 'Fitness',
  behavioral: 'Behavioral',
  medical: 'Medical',
  mindfulness: 'Mindfulness',
}

interface CoachCardProps {
  coach: Coach
  isSelected?: boolean
  onSelect?: () => void
  compact?: boolean
}

export function CoachCard({ coach, isSelected, onSelect, compact }: CoachCardProps) {
  return (
    <div className={cn(
      'rounded-2xl border p-4 transition-all',
      isSelected ? 'border-blue-300 bg-blue-50 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm',
    )}>
      <div className="flex items-start gap-3">
        <Avatar initials={coach.name.split(' ').map(n => n[0]).join('')} size={compact ? 'md' : 'lg'} color="bg-gradient-to-br from-violet-500 to-purple-600" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-semibold text-slate-900">{coach.name}</p>
            {coach.isRecommended && <Badge variant="blue" size="sm">★ Recommended</Badge>}
            {isSelected && <Badge variant="green" size="sm">✓ Your Coach</Badge>}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{coach.title}</p>
          {!compact && (
            <>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-xs text-amber-500">{'★'.repeat(Math.round(coach.rating))}</span>
                <span className="text-xs text-slate-500">{coach.rating} ({coach.reviewCount} reviews)</span>
                <span className="text-xs text-slate-400">· {coach.yearsExp}yr exp</span>
              </div>
              <p className="text-xs text-slate-600 mt-2 line-clamp-2">{coach.bio}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {coach.specialties.map((s) => (
                  <Badge key={s} variant="slate" size="sm">{SPECIALTY_LABELS[s]}</Badge>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      {onSelect && !isSelected && !compact && (
        <Button variant="outline" size="sm" className="mt-3 w-full" onClick={onSelect}>
          Select Coach
        </Button>
      )}
    </div>
  )
}
