import Link from 'next/link'
import { cn } from '@/lib/utils'

export function MandatoryCoachingBanner() {
  return (
    <div className="rounded-2xl bg-orange-50 border border-orange-200 p-4 mb-5">
      <div className="flex items-start gap-3">
        <span className="text-2xl">⚠️</span>
        <div>
          <p className="font-semibold text-orange-800 text-sm">Coaching Required</p>
          <p className="text-sm text-orange-700 mt-0.5">
            You are currently on GLP-1 therapy or supplements that require professional coaching support.
            Please ensure you have an upcoming session scheduled with Dr. Sarah Chen.
          </p>
        </div>
      </div>
    </div>
  )
}
