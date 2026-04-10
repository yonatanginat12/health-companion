'use client'
import { getBiometricStatusColor } from '@/lib/utils'
import type { BiometricStatus } from '@/types/health'

interface MetricRingProps {
  label: string
  value: number
  targetValue: number
  worstValue: number
  unit: string
  status: BiometricStatus
  size?: number
  subLabel?: string
}

export function MetricRing({ label, value, targetValue, worstValue, unit, status, size = 100, subLabel }: MetricRingProps) {
  const radius = (size / 2) * 0.78
  const circumference = 2 * Math.PI * radius
  const strokeWidth = size * 0.09

  // Progress: 0 = worst, 1 = target achieved
  const raw = (worstValue - value) / (worstValue - targetValue)
  const progress = Math.max(0, Math.min(1, raw))
  const dashoffset = circumference * (1 - progress * 0.75) // 75% of circle used
  const strokeColor = getBiometricStatusColor(status)

  // Starting angle: -225deg (bottom-left), arc goes clockwise
  const rotation = -225

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.75} ${circumference}`}
            strokeDashoffset={0}
            transform={`rotate(${rotation} ${size / 2} ${size / 2})`}
          />
          {/* Progress arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.75 * progress} ${circumference}`}
            strokeDashoffset={0}
            transform={`rotate(${rotation} ${size / 2} ${size / 2})`}
            style={{ transition: 'stroke-dasharray 0.6s ease' }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-bold text-slate-900" style={{ fontSize: size * 0.18 }}>
            {Math.round(value * 10) / 10}
          </span>
          <span className="text-slate-400" style={{ fontSize: size * 0.1 }}>{unit}</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-semibold text-slate-700">{label}</p>
        {subLabel && <p className="text-xs text-slate-400">{subLabel}</p>}
      </div>
    </div>
  )
}
