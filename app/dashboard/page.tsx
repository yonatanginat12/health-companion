'use client'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { Card } from '@/components/ui/Card'
import { MetricRing } from '@/components/dashboard/MetricRing'
import { WeightTrendChart } from '@/components/dashboard/WeightTrendChart'
import { MarkerPanel } from '@/components/dashboard/MarkerPanel'
import { RecommendationAlert } from '@/components/dashboard/RecommendationAlert'
import { PhaseStatusBanner } from '@/components/dashboard/PhaseStatusBanner'

function getBPStatus(systolic: number): 'normal' | 'borderline' | 'high' {
  if (systolic >= 140) return 'high'
  if (systolic >= 120) return 'borderline'
  return 'normal'
}

export default function DashboardPage() {
  const { state, currentBiometrics: b, weightProgressPercent } = useDemoData()

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-5">Dashboard</h1>

        <RecommendationAlert />
        <PhaseStatusBanner />

        {/* Metric Rings */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Current Health Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center">
            <MetricRing
              label="Weight"
              value={b.weightKg}
              targetValue={state.profile.targetWeightKg}
              worstValue={state.profile.startWeightKg + 2}
              unit="kg"
              status={b.weightKg <= state.profile.targetWeightKg ? 'normal' : b.weightKg <= 80 ? 'borderline' : 'high'}
              subLabel={`Goal: ${state.profile.targetWeightKg}kg`}
              size={110}
            />
            <MetricRing
              label="Cholesterol"
              value={b.cholesterolTotal}
              targetValue={200}
              worstValue={255}
              unit="mg/dL"
              status={b.cholesterolTotal < 200 ? 'normal' : b.cholesterolTotal < 240 ? 'borderline' : 'high'}
              subLabel="Goal: < 200"
              size={110}
            />
            <MetricRing
              label="Blood Sugar"
              value={b.glucoseFasting}
              targetValue={99}
              worstValue={115}
              unit="mg/dL"
              status={b.glucoseFasting < 100 ? 'normal' : b.glucoseFasting < 126 ? 'borderline' : 'high'}
              subLabel="Goal: < 100"
              size={110}
            />
            <MetricRing
              label="Systolic BP"
              value={b.systolicBP}
              targetValue={120}
              worstValue={145}
              unit="mmHg"
              status={getBPStatus(b.systolicBP)}
              subLabel="Goal: < 120"
              size={110}
            />
          </div>
        </Card>

        {/* Weight Trend */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-3">Weight Journey</h2>
          <WeightTrendChart />
        </Card>

        {/* Blood Markers */}
        <Card>
          <h2 className="text-sm font-semibold text-slate-700 mb-3">Blood Markers</h2>
          <MarkerPanel />
        </Card>
      </div>
    </AppShell>
  )
}
