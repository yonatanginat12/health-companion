'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from '@/context/OnboardingContext'
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress'
import { BrandLogo } from '@/components/onboarding/BrandLogo'
import { Button } from '@/components/ui/Button'

const WEARABLES = [
  {
    id: 'apple',
    name: 'Apple Health',
    desc: 'Steps, heart rate, sleep, workouts',
    icon: '🍎',
    color: 'bg-slate-50 border-slate-200',
    syncMsg: '90 days synced',
    data: [
      { label: 'Resting HR', value: '72 bpm', icon: '❤️' },
      { label: 'Steps yesterday', value: '8,432', icon: '👟' },
      { label: 'Sleep last night', value: '7h 24m', icon: '🌙' },
      { label: 'Active calories', value: '342 kcal', icon: '🔥' },
    ],
    insight: 'Your step count is below the 10k/day target — we\'ll build toward it in your plan.',
  },
  {
    id: 'fitbit',
    name: 'Fitbit',
    desc: 'Activity, sleep stages, heart rate',
    icon: '📊',
    color: 'bg-teal-50 border-teal-200',
    syncMsg: '30 days synced',
    data: [
      { label: '7-day avg steps', value: '7,890', icon: '👟' },
      { label: 'Sleep score', value: '78 / 100', icon: '😴' },
      { label: 'Resting HR', value: '68 bpm', icon: '❤️' },
      { label: 'Active minutes', value: '22 min/day', icon: '⚡' },
    ],
    insight: 'Sleep score of 78 is good — your plan will target 85+ through sleep hygiene habits.',
  },
  {
    id: 'garmin',
    name: 'Garmin Connect',
    desc: 'GPS workouts, VO2 max, stress',
    icon: '🏃',
    color: 'bg-blue-50 border-blue-200',
    syncMsg: '60 days synced',
    data: [
      { label: 'VO2 Max', value: '38 mL/kg/min', icon: '🫁' },
      { label: 'Stress score', value: '28 (Low)', icon: '🧠' },
      { label: 'Last GPS workout', value: '5.2 km run', icon: '🗺️' },
      { label: 'Training load', value: 'Moderate', icon: '📊' },
    ],
    insight: 'VO2 Max of 38 is below average for your age — cardio training in your plan targets 45+.',
  },
  {
    id: 'withings',
    name: 'Withings',
    desc: 'Smart scale weight, body composition',
    icon: '⚖️',
    color: 'bg-indigo-50 border-indigo-200',
    syncMsg: '90 days synced',
    data: [
      { label: 'Current weight', value: '95.1 kg', icon: '⚖️' },
      { label: 'Body fat', value: '31.2%', icon: '📊' },
      { label: 'Muscle mass', value: '64.8 kg', icon: '💪' },
      { label: 'Weight trend', value: '−0.2 kg/wk', icon: '📉' },
    ],
    insight: 'Body fat at 31.2% — your plan targets 22% by month 14 through fat loss, not muscle loss.',
  },
]

type Wearable = typeof WEARABLES[number]

function SuccessScreen({ wearable, onConnectAnother, onContinue }: {
  wearable: Wearable
  onConnectAnother: () => void
  onContinue: () => void
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl border border-green-200">
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white text-lg shrink-0">✓</div>
        <div>
          <p className="font-semibold text-green-900">{wearable.name} connected</p>
          <p className="text-xs text-green-600">{wearable.syncMsg} — data imported successfully</p>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 px-1">Data Collected</p>
        <div className="grid grid-cols-2 gap-2">
          {wearable.data.map((item) => (
            <div key={item.label} className="bg-slate-50 rounded-xl border border-slate-100 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-base">{item.icon}</span>
                <span className="text-xs text-slate-400">{item.label}</span>
              </div>
              <p className="text-sm font-bold text-slate-900">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
        <p className="text-xs text-blue-700">
          <span className="font-semibold">AI insight: </span>{wearable.insight}
        </p>
      </div>

      <div className="flex gap-2 pt-1">
        <Button variant="outline" size="sm" className="flex-1" onClick={onConnectAnother}>
          + Connect another
        </Button>
        <Button className="flex-1" onClick={onContinue}>
          Continue →
        </Button>
      </div>
    </div>
  )
}

export default function Step1Page() {
  const { addConnectedWearable, nextStep } = useOnboarding()
  const [connecting, setConnecting] = useState<string | null>(null)
  const [justConnected, setJustConnected] = useState<Wearable | null>(null)
  const [connectedIds, setConnectedIds] = useState<string[]>([])
  const router = useRouter()

  const handleConnect = (w: Wearable) => {
    setConnecting(w.id)
    setTimeout(() => {
      addConnectedWearable(w.id)
      setConnectedIds((prev) => [...new Set([...prev, w.id])])
      setConnecting(null)
      setJustConnected(w)
    }, 2000)
  }

  const handleContinue = () => {
    nextStep()
    router.push('/onboarding/step-2')
  }

  return (
    <div className="w-full max-w-xl">
      <OnboardingProgress />
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">

        {justConnected ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Connected!</h2>
            <p className="text-slate-500 text-sm mb-6">Here's what we pulled from {justConnected.name}.</p>
            <SuccessScreen
              wearable={justConnected}
              onConnectAnother={() => setJustConnected(null)}
              onContinue={handleContinue}
            />
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Connect Your Wearables</h2>
            <p className="text-slate-500 text-sm mb-6">Sync your devices so we can track biometrics automatically throughout your journey.</p>

            <div className="space-y-3">
              {WEARABLES.map((w) => {
                const isConnected = connectedIds.includes(w.id)
                const isConnecting = connecting === w.id
                return (
                  <div key={w.id} className={`p-4 rounded-2xl border transition-all ${isConnected ? 'bg-green-50 border-green-200' : w.color}`}>
                    <div className="flex items-center gap-4">
                      <BrandLogo id={w.id} size={40} />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-900">{w.name}</p>
                        <p className="text-xs text-slate-500">{w.desc}</p>
                      </div>
                      {isConnected ? (
                        <div className="flex items-center gap-1.5">
                          <span className="text-green-500">✓</span>
                          <span className="text-xs font-medium text-green-700">Synced</span>
                        </div>
                      ) : (
                        <Button size="sm" variant="outline" loading={isConnecting} onClick={() => handleConnect(w)}>
                          {isConnecting ? 'Syncing...' : 'Connect'}
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex justify-between">
              <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')}>Exit Demo</Button>
              <Button onClick={handleContinue} variant={connectedIds.length > 0 ? 'primary' : 'outline'}>
                {connectedIds.length > 0 ? 'Continue →' : 'Skip for now →'}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
