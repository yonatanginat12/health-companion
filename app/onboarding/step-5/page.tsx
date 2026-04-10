'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from '@/context/OnboardingContext'
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress'
import { Button } from '@/components/ui/Button'

const PRIORITIES = [
  { id: 'weight', label: 'Weight Loss', icon: '⚖' },
  { id: 'cholesterol', label: 'Lower Cholesterol', icon: '🩸' },
  { id: 'blood_sugar', label: 'Blood Sugar', icon: '🍬' },
  { id: 'blood_pressure', label: 'Blood Pressure', icon: '❤️' },
  { id: 'fitness', label: 'Fitness', icon: '🏃' },
  { id: 'energy', label: 'Energy & Sleep', icon: '😴' },
]

const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sedentary (desk job, little exercise)' },
  { value: 'light', label: 'Lightly active (1–2 workouts/week)' },
  { value: 'moderate', label: 'Moderately active (3–4 workouts/week)' },
  { value: 'active', label: 'Active (5+ workouts/week)' },
]

export default function Step5Page() {
  const { state, updateProfileData, prevStep } = useOnboarding()
  const router = useRouter()
  const [profile, setProfile] = useState(state.profileData)

  const bmi = profile.heightCm && profile.weightKg
    ? (parseFloat(profile.weightKg) / Math.pow(parseFloat(profile.heightCm) / 100, 2)).toFixed(1)
    : null

  const bmiLabel = bmi
    ? parseFloat(bmi) < 18.5 ? 'Underweight' : parseFloat(bmi) < 25 ? 'Normal' : parseFloat(bmi) < 30 ? 'Overweight' : 'Obese'
    : null

  const bmiColor = bmi
    ? parseFloat(bmi) < 25 ? 'text-green-600' : parseFloat(bmi) < 30 ? 'text-yellow-600' : 'text-red-600'
    : ''

  const togglePriority = (id: string) => {
    const current = profile.priorities
    const updated = current.includes(id) ? current.filter(p => p !== id) : [...current, id]
    setProfile({ ...profile, priorities: updated })
  }

  const handleSubmit = () => {
    updateProfileData(profile)
    localStorage.setItem('hc_onboarding_done', 'true')
    router.push('/onboarding/plan-build')
  }

  return (
    <div className="w-full max-w-xl">
      <OnboardingProgress />
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Your Profile & Goals</h2>
        <p className="text-slate-500 text-sm mb-6">Help us personalize your health plan.</p>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Full Name</label>
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Age</label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Height (cm)</label>
              <input type="number" value={profile.heightCm} onChange={(e) => setProfile({ ...profile, heightCm: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Weight (kg)</label>
              <input type="number" value={profile.weightKg} onChange={(e) => setProfile({ ...profile, weightKg: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Target (kg)</label>
              <input type="number" value={profile.targetWeightKg} onChange={(e) => setProfile({ ...profile, targetWeightKg: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300" />
            </div>
          </div>

          {bmi && (
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <span className="text-sm text-slate-600">BMI: </span>
                <span className={`text-sm font-bold ${bmiColor}`}>{bmi} — {bmiLabel}</span>
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Activity Level</label>
            <select
              value={profile.activityLevel}
              onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300"
            >
              {ACTIVITY_LEVELS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-2">Health Priorities</label>
            <div className="grid grid-cols-3 gap-2">
              {PRIORITIES.map(({ id, label, icon }) => (
                <button
                  key={id}
                  onClick={() => togglePriority(id)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    profile.priorities.includes(id)
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-blue-200'
                  }`}
                >
                  <div className="text-lg">{icon}</div>
                  <div className="text-xs font-medium mt-0.5">{label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between">
          <Button variant="ghost" size="sm" onClick={() => { prevStep(); router.push('/onboarding/step-4') }}>← Back</Button>
          <Button onClick={handleSubmit} size="lg">Build My Plan →</Button>
        </div>
      </div>
    </div>
  )
}
