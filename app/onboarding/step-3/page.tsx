'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from '@/context/OnboardingContext'
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress'
import { Button } from '@/components/ui/Button'

const FAKE_RESULTS = [
  { name: 'Total Cholesterol', value: '245 mg/dL', status: 'High',             color: 'text-red-600' },
  { name: 'LDL Cholesterol',   value: '162 mg/dL', status: 'High',             color: 'text-red-600' },
  { name: 'HDL Cholesterol',   value: '42 mg/dL',  status: 'Low',              color: 'text-yellow-600' },
  { name: 'Fasting Glucose',   value: '108 mg/dL', status: 'Pre-diabetic',     color: 'text-yellow-600' },
  { name: 'Systolic BP',       value: '138 mmHg',  status: 'Pre-hypertension', color: 'text-yellow-600' },
  { name: 'HbA1c',             value: '5.8%',      status: 'Pre-diabetic',     color: 'text-yellow-600' },
]

export default function Step3Page() {
  const { setUploadComplete, nextStep, prevStep } = useOnboarding()
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [parsed, setParsed] = useState(false)
  const router = useRouter()

  const handleUpload = () => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setParsed(true)
      setUploadComplete(true)
    }, 2000)
  }

  const handleContinue = () => {
    nextStep()
    router.push('/onboarding/step-4')
  }

  return (
    <div className="w-full max-w-xl">
      <OnboardingProgress />
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">

        {!parsed ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Upload Medical Documents</h2>
            <p className="text-slate-500 text-sm mb-6">Upload blood test PDFs or lab reports. We will extract your health markers automatically.</p>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload() }}
              className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${
                dragOver ? 'border-blue-400 bg-blue-50' : 'border-slate-300 hover:border-blue-300 hover:bg-slate-50'
              }`}
              onClick={handleUpload}
            >
              {uploading ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="animate-spin h-6 w-6 text-blue-600" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-blue-600">Analyzing your blood tests...</p>
                  <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: '70%' }} />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-3xl">📄</div>
                  <div>
                    <p className="font-semibold text-slate-700">Drop files here or click to upload</p>
                    <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG — Blood tests, CBC, metabolic panels</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-xs text-slate-400">or</span>
              <div className="flex-1 h-px bg-slate-100" />
            </div>
            <button
              onClick={() => { setParsed(true); setUploadComplete(true) }}
              className="mt-3 w-full text-sm text-slate-500 hover:text-slate-700 underline cursor-pointer"
            >
              Skip — use demo data
            </button>

            <div className="mt-6 flex justify-between">
              <Button variant="ghost" size="sm" onClick={() => { prevStep(); router.push('/onboarding/step-2') }}>Back</Button>
              <Button variant="outline" onClick={handleContinue}>Skip for now</Button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Results Extracted!</h2>
            <p className="text-slate-500 text-sm mb-6">We found 6 key markers in your uploaded document.</p>

            <div className="flex items-center gap-2 mb-4 p-3 bg-green-50 rounded-xl border border-green-200">
              <span className="text-green-500 text-lg">checkmark</span>
              <p className="text-sm font-medium text-green-800">Blood work analyzed — 6 markers extracted</p>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {FAKE_RESULTS.map((r) => (
                <div key={r.name} className="bg-slate-50 rounded-xl border border-slate-100 p-3">
                  <p className="text-xs text-slate-400 mb-1 leading-tight">{r.name}</p>
                  <p className="text-sm font-bold text-slate-900">{r.value}</p>
                  <p className={`text-xs font-medium mt-0.5 ${r.color}`}>{r.status}</p>
                </div>
              ))}
            </div>

            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 mb-6">
              <p className="text-xs text-blue-700">
                <span className="font-semibold">AI insight: </span>
                Cholesterol and glucose are your primary concerns. Your plan will track both monthly against clinical thresholds.
              </p>
            </div>

            <div className="flex justify-between">
              <Button variant="ghost" size="sm" onClick={() => { prevStep(); router.push('/onboarding/step-2') }}>Back</Button>
              <Button onClick={handleContinue}>Continue</Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
