'use client'
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Legend } from 'recharts'
import { useDemoData } from '@/context/DemoContext'

export function WeightTrendChart() {
  const { state, currentMonth } = useDemoData()

  // Build data: actual history up to currentMonth, target line for all months
  const totalMonths = 14
  const targetStart = state.profile.startWeightKg  // 95
  const targetEnd = state.profile.targetWeightKg    // 75

  const data = Array.from({ length: totalMonths + 1 }, (_, i) => {
    const actual = i <= currentMonth ? state.biometrics[i].weightKg : null
    const target = targetStart - (i / totalMonths) * (targetStart - targetEnd)
    return { month: i, actual, target: parseFloat(target.toFixed(1)) }
  })

  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
        <defs>
          <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis
          dataKey="month"
          tickFormatter={(v) => `M${v}`}
          tick={{ fontSize: 10, fill: '#94a3b8' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[72, 97]}
          tickFormatter={(v) => `${v}`}
          tick={{ fontSize: 10, fill: '#94a3b8' }}
          axisLine={false}
          tickLine={false}
          unit=" kg"
        />
        <Tooltip
          formatter={(value: unknown, name?: string | number) => [
            value !== null ? `${value} kg` : '—',
            name === 'actual' ? 'Alex\'s weight' : 'Target',
          ]}
          labelFormatter={(l) => `Month ${l}`}
          contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
        />
        <ReferenceLine y={75} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'Goal 75kg', position: 'right', fontSize: 10, fill: '#10b981' }} />
        <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} fill="url(#weightGrad)" connectNulls={false} dot={false} name="actual" />
        <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="target" />
        <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
