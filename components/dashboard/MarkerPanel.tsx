'use client'
import { useDemoData } from '@/context/DemoContext'
import { Badge } from '@/components/ui/Badge'
import { getBiometricStatusColor, getBiometricStatusLabel, formatMgDl, formatBP } from '@/lib/utils'
import type { BiometricStatus } from '@/types/health'

interface Marker {
  name: string
  value: string
  reference: string
  status: BiometricStatus
  trend: 'improving' | 'stable' | 'worsening'
  prevValue?: string
}

function TrendArrow({ trend }: { trend: 'improving' | 'stable' | 'worsening' }) {
  if (trend === 'improving') return <span className="text-green-500 text-base">↓</span>
  if (trend === 'worsening') return <span className="text-red-500 text-base">↑</span>
  return <span className="text-slate-400 text-base">→</span>
}

function statusBadgeVariant(s: BiometricStatus): 'green' | 'yellow' | 'red' | 'slate' {
  if (s === 'normal') return 'green'
  if (s === 'borderline') return 'yellow'
  if (s === 'high') return 'red'
  return 'slate'
}

function getStatus(value: number, high: number, borderline: number): BiometricStatus {
  if (value >= high) return 'high'
  if (value >= borderline) return 'borderline'
  return 'normal'
}

export function MarkerPanel() {
  const { currentBiometrics, prevBiometrics } = useDemoData()
  const b = currentBiometrics
  const p = prevBiometrics

  const markers: Marker[] = [
    {
      name: 'Total Cholesterol',
      value: formatMgDl(b.cholesterolTotal),
      reference: '< 200 mg/dL',
      status: getStatus(b.cholesterolTotal, 240, 200),
      trend: p ? (b.cholesterolTotal < p.cholesterolTotal ? 'improving' : b.cholesterolTotal > p.cholesterolTotal ? 'worsening' : 'stable') : 'stable',
      prevValue: p ? formatMgDl(p.cholesterolTotal) : undefined,
    },
    {
      name: 'LDL Cholesterol',
      value: formatMgDl(b.cholesterolLDL),
      reference: '< 100 mg/dL',
      status: getStatus(b.cholesterolLDL, 160, 130),
      trend: p ? (b.cholesterolLDL < p.cholesterolLDL ? 'improving' : b.cholesterolLDL > p.cholesterolLDL ? 'worsening' : 'stable') : 'stable',
    },
    {
      name: 'Fasting Glucose',
      value: formatMgDl(b.glucoseFasting),
      reference: '70–99 mg/dL',
      status: getStatus(b.glucoseFasting, 126, 100),
      trend: p ? (b.glucoseFasting < p.glucoseFasting ? 'improving' : b.glucoseFasting > p.glucoseFasting ? 'worsening' : 'stable') : 'stable',
    },
    {
      name: 'Blood Pressure',
      value: formatBP(b.systolicBP, b.diastolicBP),
      reference: '< 120/80 mmHg',
      status: getStatus(b.systolicBP, 140, 120),
      trend: p ? (b.systolicBP < p.systolicBP ? 'improving' : b.systolicBP > p.systolicBP ? 'worsening' : 'stable') : 'stable',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {markers.map((m) => (
        <div key={m.name} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-500 mb-0.5">{m.name}</p>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold text-slate-900">{m.value}</span>
              <TrendArrow trend={m.trend} />
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Ref: {m.reference}</p>
          </div>
          <Badge variant={statusBadgeVariant(m.status)} size="sm">{getBiometricStatusLabel(m.status)}</Badge>
        </div>
      ))}
    </div>
  )
}
