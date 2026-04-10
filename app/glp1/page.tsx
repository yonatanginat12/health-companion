'use client'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { GLP1StatusCard } from '@/components/glp1/GLP1StatusCard'
import { GLP1TaperingPlan } from '@/components/glp1/GLP1TaperingPlan'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

const HABIT_GOALS = [
  { label: 'Daily 45-min walk', icon: '🚶', achieved: true },
  { label: 'Mediterranean diet consistency', icon: '🥗', achieved: true },
  { label: 'Mindful eating (no screen eating)', icon: '🧘', achieved: false },
  { label: 'Consistent 7h+ sleep', icon: '😴', achieved: true },
  { label: 'Stress management routine', icon: '🌿', achieved: false },
  { label: 'Weekly strength training', icon: '💪', achieved: true },
]

export default function GLP1Page() {
  const { state, currentMonth, isTapering, currentPhase } = useDemoData()
  const glp1 = state.glp1

  if (!glp1) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto text-center py-16">
          <p className="text-5xl mb-4">💊</p>
          <h2 className="text-xl font-bold text-slate-900 mb-2">GLP-1 Track Not Active</h2>
          <p className="text-slate-500 mb-6">Use the Month Scrubber in the top bar to jump to Month 6+ to see the GLP-1 therapy track.</p>
        </div>
      </AppShell>
    )
  }

  const isCompleted = currentMonth >= glp1.projectedEndMonth
  const completedHabits = HABIT_GOALS.filter(h => h.achieved).length

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-slate-900">GLP-1 Track</h1>
          <Badge variant={isCompleted ? 'green' : isTapering ? 'purple' : 'orange'}>
            {isCompleted ? '✓ Completed' : isTapering ? 'Tapering Phase' : 'Active Therapy'}
          </Badge>
        </div>

        {/* Status Card */}
        <div className="mb-5">
          <GLP1StatusCard />
        </div>

        {/* Key Goals during GLP-1 */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-3">GLP-1 Phase Goals</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-orange-50 rounded-xl border border-orange-100">
              <p className="text-2xl font-bold text-orange-700">-17kg</p>
              <p className="text-xs text-slate-500">Target weight loss on GLP-1</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-xl border border-green-100">
              <p className="text-2xl font-bold text-green-700">&lt;175</p>
              <p className="text-xs text-slate-500">Target cholesterol (mg/dL)</p>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-2xl font-bold text-blue-700">&lt;95</p>
              <p className="text-xs text-slate-500">Target fasting glucose</p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-xl border border-purple-100">
              <p className="text-2xl font-bold text-purple-700">&lt;120</p>
              <p className="text-xs text-slate-500">Target systolic BP</p>
            </div>
          </div>
        </Card>

        {/* Tapering Chart */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-1">Dose Schedule</h2>
          <p className="text-xs text-slate-400 mb-3">Weekly semaglutide dose — initiation → escalation → maintenance → taper → off</p>
          <GLP1TaperingPlan />
        </Card>

        {/* Habit Building - Exit Strategy */}
        <Card className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-700">Exit Strategy — Habit Foundation</h2>
            <span className="text-xs text-slate-500">{completedHabits}/{HABIT_GOALS.length} habits</span>
          </div>
          <p className="text-xs text-slate-500 mb-3">These habits will sustain your results after GLP-1 is stopped.</p>
          <div className="space-y-2">
            {HABIT_GOALS.map((h) => (
              <div
                key={h.label}
                className={`flex items-center gap-3 p-2.5 rounded-xl border ${h.achieved ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-100'}`}
              >
                <span className="text-lg">{h.icon}</span>
                <span className={`text-sm ${h.achieved ? 'text-green-800' : 'text-slate-600'}`}>{h.label}</span>
                {h.achieved ? (
                  <span className="ml-auto text-green-500">✓</span>
                ) : (
                  <span className="ml-auto text-xs text-slate-400">In progress</span>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Mandatory Coaching Reminder */}
        <Card>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🩺</span>
            <div className="flex-1">
              <p className="font-semibold text-slate-900 text-sm mb-1">Coaching is mandatory while on GLP-1</p>
              <p className="text-sm text-slate-600 mb-3">Regular sessions with Dr. Sarah Chen ensure safe monitoring, dose management, and habit building for long-term success.</p>
              <Link href="/coaching">
                <Button variant="outline" size="sm">View Coaching Sessions</Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
