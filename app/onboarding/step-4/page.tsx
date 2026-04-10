'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from '@/context/OnboardingContext'
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress'
import { BrandLogo } from '@/components/onboarding/BrandLogo'
import { Button } from '@/components/ui/Button'

// SOURCE_ID → brand logo id mapping
const SOURCE_LOGO: Record<string, string> = {
  'Apple Health': 'apple',
  'Withings': 'withings',
  'Fitbit': 'fitbit',
  'Garmin': 'garmin',
  'Epic MyChart': 'epic',
  'Kaiser': 'kaiser',
  'Quest Diagnostics': 'quest',
  'CommonSpirit': 'commonspirit',
  'Uploaded Document': 'quest', // reuse quest blue for doc
}

interface MetricSource {
  source: string
  value: string
  date: string
}

interface MetricRow {
  id: string
  label: string
  category: string
  sources: MetricSource[]
}

const ALL_METRICS: MetricRow[] = [
  // Body composition
  {
    id: 'weight',
    label: 'Weight',
    category: 'Body',
    sources: [
      { source: 'Withings', value: '95.1 kg', date: 'Today' },
      { source: 'Epic MyChart', value: '94.8 kg', date: 'Last visit · 3mo ago' },
    ],
  },
  {
    id: 'body_fat',
    label: 'Body Fat',
    category: 'Body',
    sources: [{ source: 'Withings', value: '31.2%', date: 'Today' }],
  },
  // Activity
  {
    id: 'steps',
    label: 'Daily Steps',
    category: 'Activity',
    sources: [{ source: 'Apple Health', value: '8,432 / day', date: '7d avg' }],
  },
  {
    id: 'resting_hr',
    label: 'Resting Heart Rate',
    category: 'Activity',
    sources: [
      { source: 'Apple Health', value: '72 bpm', date: '7d avg' },
      { source: 'Epic MyChart', value: '68 bpm', date: 'Last visit · 3mo ago' },
    ],
  },
  {
    id: 'sleep',
    label: 'Sleep Duration',
    category: 'Activity',
    sources: [{ source: 'Apple Health', value: '7h 24m', date: 'Last night' }],
  },
  // Labs
  {
    id: 'cholesterol_total',
    label: 'Total Cholesterol',
    category: 'Labs',
    sources: [
      { source: 'Quest Diagnostics', value: '245 mg/dL', date: '6mo ago' },
      { source: 'Uploaded Document', value: '245 mg/dL', date: '2mo ago' },
    ],
  },
  {
    id: 'ldl',
    label: 'LDL Cholesterol',
    category: 'Labs',
    sources: [{ source: 'Quest Diagnostics', value: '162 mg/dL', date: '6mo ago' }],
  },
  {
    id: 'hdl',
    label: 'HDL Cholesterol',
    category: 'Labs',
    sources: [{ source: 'Quest Diagnostics', value: '42 mg/dL', date: '6mo ago' }],
  },
  {
    id: 'glucose',
    label: 'Fasting Glucose',
    category: 'Labs',
    sources: [
      { source: 'Quest Diagnostics', value: '108 mg/dL', date: '6mo ago' },
      { source: 'Epic MyChart', value: '106 mg/dL', date: '4mo ago' },
      { source: 'Uploaded Document', value: '108 mg/dL', date: '2mo ago' },
    ],
  },
  {
    id: 'hba1c',
    label: 'HbA1c',
    category: 'Labs',
    sources: [{ source: 'Uploaded Document', value: '5.8%', date: '2mo ago' }],
  },
  {
    id: 'bp',
    label: 'Blood Pressure',
    category: 'Vitals',
    sources: [
      { source: 'Epic MyChart', value: '138/88 mmHg', date: '3mo ago' },
      { source: 'Uploaded Document', value: '138 mmHg systolic', date: '2mo ago' },
    ],
  },
]

// True conflict = multiple sources with different values
function isConflict(m: MetricRow) {
  if (m.sources.length < 2) return false
  const vals = m.sources.map(s => s.value)
  return new Set(vals).size > 1
}

function isConfirmed(m: MetricRow) {
  if (m.sources.length < 2) return false
  const vals = m.sources.map(s => s.value)
  return new Set(vals).size === 1
}

const CATEGORIES = ['Body', 'Activity', 'Labs', 'Vitals']

export default function Step4Page() {
  const { nextStep, prevStep } = useOnboarding()
  const router = useRouter()

  // Track which source is selected for conflict metrics (default: first/most recent)
  const [selections, setSelections] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {}
    ALL_METRICS.forEach((m) => { if (isConflict(m)) init[m.id] = 0 })
    return init
  })

  const conflicts = ALL_METRICS.filter(isConflict)
  const unresolvedConflicts = conflicts.filter((m) => selections[m.id] === undefined)

  return (
    <div className="w-full max-w-xl">
      <OnboardingProgress />
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Review Your Data</h2>
        <p className="text-slate-500 text-sm mb-2">
          We collected {ALL_METRICS.length} metrics from your integrations.
          {conflicts.length > 0 && (
            <span className="text-amber-600 font-medium"> {conflicts.length} metrics have conflicting values — please choose your preferred source.</span>
          )}
        </p>

        {/* Conflict resolution banner */}
        {conflicts.length > 0 && (
          <div className="mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">⚠</span>
            <p className="text-xs text-amber-700">
              <span className="font-semibold">Source conflicts detected</span> — different integrations reported different values for {conflicts.length} metrics. Select which source to use for your plan.
            </p>
          </div>
        )}

        <div className="space-y-5 max-h-[420px] overflow-y-auto pr-1">
          {CATEGORIES.map((cat) => {
            const rows = ALL_METRICS.filter((m) => m.category === cat)
            if (!rows.length) return null
            return (
              <div key={cat}>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">{cat}</p>
                <div className="space-y-2">
                  {rows.map((m) => {
                    const conflict = isConflict(m)
                    const confirmed = isConfirmed(m)
                    const single = m.sources.length === 1

                    return (
                      <div
                        key={m.id}
                        className={`rounded-xl border p-3 ${
                          conflict ? 'border-amber-200 bg-amber-50' :
                          confirmed ? 'border-emerald-200 bg-emerald-50' :
                          'border-slate-100 bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs font-semibold text-slate-700">{m.label}</p>
                          {conflict && (
                            <span className="text-xs font-medium text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded-full">Conflict</span>
                          )}
                          {confirmed && (
                            <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-full">Confirmed ×{m.sources.length}</span>
                          )}
                        </div>

                        {single ? (
                          /* Single source — just show it */
                          <div className="flex items-center gap-2">
                            <BrandLogo id={SOURCE_LOGO[m.sources[0].source] ?? 'quest'} size={20} />
                            <span className="text-sm font-bold text-slate-900">{m.sources[0].value}</span>
                            <span className="text-xs text-slate-400 ml-auto">{m.sources[0].date}</span>
                          </div>
                        ) : conflict ? (
                          /* Conflict — radio picker */
                          <div className="space-y-1.5 mt-1">
                            {m.sources.map((src, i) => (
                              <label
                                key={i}
                                className={`flex items-center gap-2.5 p-2 rounded-lg cursor-pointer transition-colors ${
                                  selections[m.id] === i ? 'bg-blue-50 border border-blue-200' : 'bg-white border border-transparent hover:border-slate-200'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={m.id}
                                  checked={selections[m.id] === i}
                                  onChange={() => setSelections((prev) => ({ ...prev, [m.id]: i }))}
                                  className="accent-blue-600"
                                />
                                <BrandLogo id={SOURCE_LOGO[src.source] ?? 'quest'} size={20} />
                                <div className="flex-1">
                                  <span className="text-sm font-bold text-slate-900">{src.value}</span>
                                  <span className="text-xs text-slate-400 ml-1.5">{src.source}</span>
                                </div>
                                <span className="text-xs text-slate-400">{src.date}</span>
                              </label>
                            ))}
                          </div>
                        ) : (
                          /* Confirmed by multiple — show all with check */
                          <div className="space-y-1 mt-1">
                            {m.sources.map((src, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <BrandLogo id={SOURCE_LOGO[src.source] ?? 'quest'} size={20} />
                                <span className="text-sm font-bold text-slate-900">{src.value}</span>
                                <span className="text-xs text-slate-400 ml-1">{src.source}</span>
                                {i === 0 && <span className="ml-auto text-xs text-emerald-600">✓ match</span>}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">
          <Button variant="ghost" size="sm" onClick={() => { prevStep(); router.push('/onboarding/step-3') }}>← Back</Button>
          <div className="flex items-center gap-3">
            {unresolvedConflicts.length > 0 && (
              <p className="text-xs text-amber-600">{unresolvedConflicts.length} conflict{unresolvedConflicts.length > 1 ? 's' : ''} unresolved</p>
            )}
            <Button onClick={() => { nextStep(); router.push('/onboarding/step-5') }}>
              Continue →
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
