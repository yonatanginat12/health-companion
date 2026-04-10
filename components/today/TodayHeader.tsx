'use client'
import { useDemoData } from '@/context/DemoContext'

const PHASE_GRADIENTS: Record<string, string> = {
  lifestyle:   'from-emerald-500 via-green-400 to-teal-400',
  supplements: 'from-blue-500 via-cyan-400 to-sky-400',
  glp1:        'from-orange-500 via-amber-400 to-yellow-400',
  tapering:    'from-purple-500 via-violet-400 to-indigo-400',
  maintenance: 'from-teal-500 via-cyan-400 to-emerald-400',
}

const PHASE_TAGLINES: Record<string, string> = {
  lifestyle:   'Building the foundation',
  supplements: 'Accelerating progress',
  glp1:        'GLP-1 therapy active',
  tapering:    'Tapering off medication',
  maintenance: 'Sustaining results',
}

export function TodayHeader() {
  const { currentMonth, currentPhase, currentBiometrics, weightLostKg } = useDemoData()

  const gradient = PHASE_GRADIENTS[currentPhase.type] ?? PHASE_GRADIENTS.lifestyle
  const tagline  = PHASE_TAGLINES[currentPhase.type] ?? ''

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} px-5 py-4 text-white mb-4`}>
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />
      <div className="relative flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">
              {currentPhase.label}
            </span>
            <span className="text-white/60 text-xs">{tagline}</span>
          </div>
          <h1 className="text-lg font-bold leading-tight" style={{ fontFamily: "'DM Serif Display', serif" }}>
            Good morning, Alex
          </h1>
          <p className="text-white/60 text-xs mt-0.5">Month {currentMonth} · Day {currentMonth * 30 + 1}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-2xl font-bold tabular-nums leading-none">
            {currentBiometrics.weightKg}<span className="text-sm font-normal opacity-70">kg</span>
          </div>
          {weightLostKg > 0 && (
            <p className="text-xs font-medium text-white/80 mt-0.5">−{weightLostKg}kg lost</p>
          )}
        </div>
      </div>
    </div>
  )
}
