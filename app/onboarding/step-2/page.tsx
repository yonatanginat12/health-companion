'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from '@/context/OnboardingContext'
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress'
import { BrandLogo } from '@/components/onboarding/BrandLogo'
import { Button } from '@/components/ui/Button'

const SYSTEMS = [
  {
    id: 'epic',
    name: 'Epic MyChart',
    desc: 'Connect your Epic health records',
    icon: '🏥',
    color: 'bg-red-50 border-red-200',
    data: [
      { label: 'Records synced', value: '47', icon: '📋' },
      { label: 'Last visit', value: 'Primary Care · 3mo ago', icon: '🏥' },
      { label: 'Active conditions', value: 'Hypertension, Pre-diabetes', icon: '🩺' },
      { label: 'Medications', value: 'None active', icon: '💊' },
    ],
    insight: 'Your hypertension and pre-diabetes flags are incorporated into your plan goals and monitoring thresholds.',
  },
  {
    id: 'kaiser',
    name: 'Kaiser Permanente',
    desc: 'Access Kaiser health data',
    icon: '🌿',
    color: 'bg-green-50 border-green-200',
    data: [
      { label: 'Records synced', value: '23', icon: '📋' },
      { label: 'Last visit', value: 'Cardiology · 4mo ago', icon: '🫀' },
      { label: 'Lab panels', value: '2 results found', icon: '🧪' },
      { label: 'Referrals', value: 'Dietitian (pending)', icon: '📄' },
    ],
    insight: 'Cardiology visit notes added context to your cholesterol targets. Dietitian referral aligned with your nutrition plan.',
  },
  {
    id: 'commonspirit',
    name: 'CommonSpirit Health',
    desc: 'CommonSpirit patient portal',
    icon: '💙',
    color: 'bg-blue-50 border-blue-200',
    data: [
      { label: 'Records synced', value: '18', icon: '📋' },
      { label: 'Last visit', value: 'Endocrinology · 6mo ago', icon: '🏥' },
      { label: 'Immunizations', value: 'Up to date', icon: '💉' },
      { label: 'Screenings', value: 'Colonoscopy due 2026', icon: '📅' },
    ],
    insight: 'Endocrinology notes confirm pre-diabetic status — glucose monitoring is a key metric in your plan.',
  },
  {
    id: 'quest',
    name: 'Quest Diagnostics',
    desc: 'Lab results from Quest',
    icon: '🧪',
    color: 'bg-purple-50 border-purple-200',
    data: [
      { label: 'Lab panels', value: '5 imported', icon: '🧪' },
      { label: 'Latest CBC', value: 'Nov 2025 — Normal', icon: '🩸' },
      { label: 'Cholesterol', value: '245 mg/dL (High)', icon: '⚠️' },
      { label: 'HbA1c', value: '5.8% (Pre-diabetic)', icon: '🍬' },
    ],
    insight: 'Lab history confirms your starting baselines. We\'ll track cholesterol and HbA1c monthly against your targets.',
  },
]

type System = typeof SYSTEMS[number]

function SuccessScreen({ system, onConnectAnother, onContinue }: {
  system: System
  onConnectAnother: () => void
  onContinue: () => void
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl border border-green-200">
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white text-lg shrink-0">✓</div>
        <div>
          <p className="font-semibold text-green-900">{system.name} connected</p>
          <p className="text-xs text-green-600">Health records imported and analyzed</p>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 px-1">Records Imported</p>
        <div className="grid grid-cols-2 gap-2">
          {system.data.map((item) => (
            <div key={item.label} className="bg-slate-50 rounded-xl border border-slate-100 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-base">{item.icon}</span>
                <span className="text-xs text-slate-400">{item.label}</span>
              </div>
              <p className="text-sm font-bold text-slate-900 leading-snug">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
        <p className="text-xs text-blue-700">
          <span className="font-semibold">AI insight: </span>{system.insight}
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

export default function Step2Page() {
  const { addConnectedSystem, nextStep, prevStep } = useOnboarding()
  const [connecting, setConnecting] = useState<string | null>(null)
  const [justConnected, setJustConnected] = useState<System | null>(null)
  const [connectedIds, setConnectedIds] = useState<string[]>([])
  const router = useRouter()

  const handleConnect = (sys: System) => {
    setConnecting(sys.id)
    setTimeout(() => {
      addConnectedSystem(sys.id)
      setConnectedIds((prev) => [...new Set([...prev, sys.id])])
      setConnecting(null)
      setJustConnected(sys)
    }, 1800)
  }

  const handleContinue = () => {
    nextStep()
    router.push('/onboarding/step-3')
  }

  return (
    <div className="w-full max-w-xl">
      <OnboardingProgress />
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">

        {justConnected ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Records Imported!</h2>
            <p className="text-slate-500 text-sm mb-6">Here's what we found in {justConnected.name}.</p>
            <SuccessScreen
              system={justConnected}
              onConnectAnother={() => setJustConnected(null)}
              onContinue={handleContinue}
            />
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Connect Health Records</h2>
            <p className="text-slate-500 text-sm mb-6">Connect your health portals so we can import your medical history and lab results.</p>

            <div className="space-y-3">
              {SYSTEMS.map((sys) => {
                const isConnected = connectedIds.includes(sys.id)
                const isConnecting = connecting === sys.id
                return (
                  <div key={sys.id} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isConnected ? 'bg-green-50 border-green-200' : sys.color}`}>
                    <BrandLogo id={sys.id} size={40} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{sys.name}</p>
                      <p className="text-xs text-slate-500">{sys.desc}</p>
                    </div>
                    {isConnected ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-green-500">✓</span>
                        <span className="text-xs font-medium text-green-700">Connected</span>
                      </div>
                    ) : (
                      <Button size="sm" variant="outline" loading={isConnecting} onClick={() => handleConnect(sys)}>
                        {isConnecting ? 'Connecting...' : 'Connect'}
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex justify-between">
              <Button variant="ghost" size="sm" onClick={() => { prevStep(); router.push('/onboarding/step-1') }}>← Back</Button>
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
