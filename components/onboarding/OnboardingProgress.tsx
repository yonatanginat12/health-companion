'use client'
import { useOnboarding } from '@/context/OnboardingContext'
import { cn } from '@/lib/utils'

const STEPS = [
  { n: 1, label: 'Wearables' },
  { n: 2, label: 'Health Records' },
  { n: 3, label: 'Documents' },
  { n: 4, label: 'Review Data' },
  { n: 5, label: 'Profile' },
]

export function OnboardingProgress() {
  const { state } = useOnboarding()
  return (
    <div className="flex items-center gap-2 mb-8">
      {STEPS.map((step, i) => (
        <div key={step.n} className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1">
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
              state.step > step.n ? 'bg-green-500 text-white' :
              state.step === step.n ? 'bg-blue-600 text-white ring-4 ring-blue-100' :
              'bg-slate-200 text-slate-400',
            )}>
              {state.step > step.n ? '✓' : step.n}
            </div>
            <span className={cn('text-xs hidden sm:block', state.step === step.n ? 'text-blue-600 font-medium' : 'text-slate-400')}>
              {step.label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={cn('h-0.5 w-8 sm:w-12 rounded-full mb-5', state.step > step.n ? 'bg-green-400' : 'bg-slate-200')} />
          )}
        </div>
      ))}
    </div>
  )
}
