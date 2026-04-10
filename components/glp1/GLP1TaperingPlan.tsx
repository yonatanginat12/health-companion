'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useDemoData } from '@/context/DemoContext'

export function GLP1TaperingPlan() {
  const { state, currentMonth } = useDemoData()
  const glp1 = state.glp1
  if (!glp1) return null

  const data = glp1.weeklySchedule.map((w) => ({
    week: `W${w.week}`,
    dose: w.doseMg,
    month: w.month,
    phase: w.phase,
    isPast: w.month <= currentMonth,
  }))

  const getColor = (phase: string, isPast: boolean) => {
    if (!isPast) return '#e2e8f0'
    switch (phase) {
      case 'initiation': return '#fb923c'
      case 'escalation': return '#f97316'
      case 'maintenance': return '#ea580c'
      case 'tapering': return '#a855f7'
      case 'completed': return '#10b981'
      default: return '#94a3b8'
    }
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="week" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
          <YAxis domain={[0, 1.2]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="mg" />
          <Tooltip
            formatter={(v: unknown) => [`${v}mg`, 'Dose']}
            contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
          />
          <Bar dataKey="dose" radius={[3, 3, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={getColor(entry.phase, entry.isPast)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-3 mt-2 justify-center">
        {[
          { label: 'Initiation', color: '#fb923c' },
          { label: 'Escalation', color: '#f97316' },
          { label: 'Maintenance', color: '#ea580c' },
          { label: 'Tapering', color: '#a855f7' },
          { label: 'Completed', color: '#10b981' },
        ].map(({ label, color }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
            <span className="text-xs text-slate-500">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
