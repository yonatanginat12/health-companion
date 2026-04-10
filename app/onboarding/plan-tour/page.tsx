'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'

const PHASES = [
  {
    emoji: '🌱',
    label: 'Foundation',
    months: 'Months 0 – 3',
    gradient: 'from-emerald-500 to-teal-400',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    headline: 'Build the habits that make everything else possible.',
    actions: [
      'Mediterranean diet · 1,800 kcal/day',
      '30-min walks 5×/week',
      'Strength training 2×/week',
      'Lights out by 10:30 pm',
    ],
    goal: 'Lose ~6kg. Lower cholesterol by 20 points.',
    milestone: 'If you miss targets at month 3, the plan escalates.',
  },
  {
    emoji: '💊',
    label: 'Supplements',
    months: 'Months 3 – 6',
    gradient: 'from-blue-500 to-cyan-400',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    headline: 'Accelerate progress with evidence-based supplements + coaching.',
    actions: [
      'Berberine 500mg × 3/day (with meals)',
      'Omega-3 2g/day (with dinner)',
      'Bi-weekly sessions with Dr. Sarah Chen',
      'Add HIIT 1×/week to exercise plan',
    ],
    goal: 'Reach 88kg. Cholesterol below 210.',
    milestone: 'If weight gap persists at month 6, GLP-1 therapy is introduced.',
  },
  {
    emoji: '💉',
    label: 'GLP-1 Therapy',
    months: 'Months 6 – 10',
    gradient: 'from-orange-500 to-amber-400',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    headline: 'Semaglutide bridges the gap. Weekly coaching is mandatory.',
    actions: [
      'Semaglutide: 0.25mg → 0.5mg → 1mg/week',
      'Weekly coaching sessions (required)',
      'Adapted exercise — lower intensity weeks 1–2',
      'Appetite & nausea monitoring daily',
    ],
    goal: 'Reach 78kg. All blood markers normalizing.',
    milestone: 'At month 10 — if goals met, begin tapering off GLP-1.',
  },
  {
    emoji: '📉',
    label: 'GLP-1 Taper',
    months: 'Months 10 – 12',
    gradient: 'from-purple-500 to-violet-400',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700',
    headline: 'Structured exit from medication. Habits carry the load.',
    actions: [
      'Dose taper: 1mg → 0.75 → 0.5 → 0.25 → 0mg',
      'Mindful eating practice intensified',
      'Monthly coaching check-ins',
      'Calorie tracking reinforced',
    ],
    goal: 'Reach 75.5kg drug-free. All habits self-sustaining.',
    milestone: 'Month 12 — GLP-1 fully stopped. Enter maintenance.',
  },
  {
    emoji: '🏆',
    label: 'Maintenance',
    months: 'Months 12 – 14',
    gradient: 'from-teal-500 to-green-400',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-700',
    headline: 'No medications. All goals achieved. Sustain for life.',
    actions: [
      'Maintenance calories (~2,000 kcal/day)',
      'Exercise as lifestyle — 4–5×/week',
      'Quarterly biometric check-ins',
      'Optional coaching on demand',
    ],
    goal: 'Hold 75kg. Cholesterol 160. Glucose 85. BP 112/74.',
    milestone: 'Month 14 — Alex\'s full transformation complete.',
  },
]

const TODAY_ACTIONS = [
  { emoji: '🚶', action: 'Walk 30 minutes', when: 'Before or after work' },
  { emoji: '🥗', action: 'Mediterranean breakfast', when: 'Greek yogurt + berries + nuts' },
  { emoji: '🌙', action: 'Set a 10:30pm alarm', when: 'No screens after 9:30pm' },
]

export default function PlanTourPage() {
  const [slide, setSlide] = useState(0)
  const router = useRouter()

  const total = PHASES.length + 1 // phases + final today slide
  const isToday = slide === PHASES.length
  const phase = isToday ? null : PHASES[slide]

  return (
    <div className="w-full max-w-xl">
      {/* Progress dots */}
      <div className="flex items-center justify-center gap-1.5 mb-8">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all ${
              i === slide ? 'w-6 h-2 bg-blue-600' : i < slide ? 'w-2 h-2 bg-green-500' : 'w-2 h-2 bg-slate-200'
            }`}
          />
        ))}
      </div>

      {!isToday && phase ? (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Phase header */}
          <div className={`bg-gradient-to-r ${phase.gradient} px-7 py-6 text-white`}>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{phase.emoji}</span>
              <div>
                <p className="text-white/70 text-xs font-medium uppercase tracking-wide">{phase.months}</p>
                <h2 className="text-xl font-bold">{phase.label}</h2>
              </div>
            </div>
            <p className="text-white/85 text-sm leading-snug">{phase.headline}</p>
          </div>

          <div className="px-7 py-5 space-y-4">
            {/* Actions */}
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">What you will do</p>
              <div className="space-y-2">
                {phase.actions.map((a, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className={`w-5 h-5 rounded-full ${phase.bg} ${phase.border} border flex items-center justify-center shrink-0 mt-0.5`}>
                      <span className={`text-xs font-bold ${phase.text}`}>{i + 1}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-snug">{a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Goal */}
            <div className={`${phase.bg} ${phase.border} border rounded-xl p-3`}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">Phase goal</p>
              <p className={`text-sm font-semibold ${phase.text}`}>{phase.goal}</p>
            </div>

            {/* Escalation note */}
            <p className="text-xs text-slate-400 flex items-start gap-1.5">
              <span>ℹ</span><span>{phase.milestone}</span>
            </p>
          </div>

          <div className="px-7 pb-6 flex justify-between items-center">
            <button
              onClick={() => setSlide(Math.max(0, slide - 1))}
              className="text-sm text-slate-400 hover:text-slate-600 disabled:opacity-30"
              disabled={slide === 0}
            >
              ← Back
            </button>
            <Button onClick={() => setSlide(slide + 1)}>
              {slide === PHASES.length - 1 ? "What's today? →" : 'Next phase →'}
            </Button>
          </div>
        </div>
      ) : (
        /* Today slide */
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-500 px-7 py-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">🎯</span>
              <div>
                <p className="text-white/70 text-xs font-medium uppercase tracking-wide">Day 1 · Right Now</p>
                <h2 className="text-xl font-bold">Start Today</h2>
              </div>
            </div>
            <p className="text-white/85 text-sm">Your 14-month plan is active. Here are the only three things that matter today.</p>
          </div>

          <div className="px-7 py-5 space-y-3">
            {TODAY_ACTIONS.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-2xl shrink-0">{item.emoji}</span>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{item.action}</p>
                  <p className="text-xs text-slate-400">{item.when}</p>
                </div>
              </div>
            ))}

            <div className="pt-2 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
              <p className="text-sm text-emerald-700 font-medium">Small wins today → 20kg gone in 14 months.</p>
            </div>
          </div>

          <div className="px-7 pb-6 flex justify-between items-center">
            <button onClick={() => setSlide(slide - 1)} className="text-sm text-slate-400 hover:text-slate-600">
              ← Back
            </button>
            <Button onClick={() => router.push('/today')} size="lg">
              Open Today's Plan →
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
