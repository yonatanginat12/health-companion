'use client'
import { useState } from 'react'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { BiometricChart } from '@/components/progress/BiometricChart'
import { MilestoneTracker } from '@/components/progress/MilestoneTracker'

const TABS = [
  { id: 'cholesterol', label: 'Cholesterol' },
  { id: 'glucose', label: 'Blood Sugar' },
  { id: 'bp', label: 'Blood Pressure' },
]

const CHART_CONFIG = {
  cholesterol: { metric: 'cholesterolTotal' as const, color: '#f59e0b', targetValue: 200, label: 'Total Cholesterol', unit: 'mg/dL', normalMax: 200 },
  glucose:     { metric: 'glucoseFasting'   as const, color: '#ef4444', targetValue: 99,  label: 'Fasting Glucose',  unit: 'mg/dL', normalMax: 99 },
  bp:          { metric: 'systolicBP'       as const, color: '#a855f7', targetValue: 120, label: 'Systolic BP',      unit: 'mmHg',  normalMax: 120 },
}

export default function ProgressPage() {
  const { activeGoals, weightLostKg, weightToGoKg, weightProgressPercent } = useDemoData()
  const [activeTab, setActiveTab] = useState('cholesterol')

  const chart = CHART_CONFIG[activeTab as keyof typeof CHART_CONFIG]

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-5">Progress</h1>

        {/* Goals overview */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Goal Progress</h2>
          <div className="space-y-3">
            {activeGoals.map((goal) => (
              <div key={goal.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-700">{goal.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">{Math.round(goal.currentValue)} {goal.targetUnit}</span>
                    <span className={`text-xs font-semibold ${goal.status === 'achieved' ? 'text-green-600' : goal.status === 'at_risk' ? 'text-red-500' : 'text-blue-600'}`}>
                      {goal.status === 'achieved' ? '✓ Done' : `${goal.progressPercent}%`}
                    </span>
                  </div>
                </div>
                <ProgressBar
                  value={goal.progressPercent}
                  color={goal.status === 'achieved' ? 'bg-green-500' : goal.status === 'at_risk' ? 'bg-red-400' : 'bg-blue-500'}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Biometric Charts */}
        <Card className="mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-700">Biometric Trends</h2>
          </div>
          <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} className="mb-4" />
          <BiometricChart {...chart} />
          <p className="text-xs text-slate-400 mt-2 text-center">Green shaded area = target range</p>
        </Card>

        {/* Milestones */}
        <Card>
          <h2 className="text-sm font-semibold text-slate-700 mb-3">Milestones</h2>
          <MilestoneTracker />
        </Card>
      </div>
    </AppShell>
  )
}
