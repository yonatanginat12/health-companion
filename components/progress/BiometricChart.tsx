'use client'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, ReferenceArea } from 'recharts'
import { useDemoData } from '@/context/DemoContext'

interface BiometricChartProps {
  metric: 'cholesterolTotal' | 'cholesterolLDL' | 'glucoseFasting' | 'systolicBP'
  color: string
  targetValue: number
  label: string
  unit: string
  normalMax: number
}

export function BiometricChart({ metric, color, targetValue, label, unit, normalMax }: BiometricChartProps) {
  const { state, currentMonth } = useDemoData()

  const data = state.biometrics.slice(0, currentMonth + 1).map((b) => ({
    month: b.month,
    value: b[metric],
  }))

  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={data} margin={{ top: 5, right: 15, left: -20, bottom: 5 }}>
        <ReferenceArea y1={0} y2={normalMax} fill="#dcfce7" fillOpacity={0.3} />
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="month" tickFormatter={(v) => `M${v}`} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit={` ${unit.split('/')[0]}`} />
        <Tooltip
          formatter={(v: unknown) => [`${v} ${unit}`, label]}
          labelFormatter={(l) => `Month ${l}`}
          contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
        />
        <ReferenceLine y={targetValue} stroke="#10b981" strokeDasharray="4 4" label={{ value: `Target ${targetValue}`, position: 'right', fontSize: 9, fill: '#10b981' }} />
        <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} dot={{ r: 3, fill: color }} activeDot={{ r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
