'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PlanBuilderChat } from '@/components/plan/PlanBuilderChat'
import { Avatar } from '@/components/ui/Avatar'

export default function PlanBuildPage() {
  const router = useRouter()
  const [planReady, setPlanReady] = useState(false)

  return (
    <div className="w-full max-w-xl">
      <div className="flex items-center gap-3 mb-6 px-1">
        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold ring-4 ring-blue-100">✦</div>
        <div>
          <p className="text-xs text-blue-600 font-medium uppercase tracking-wide">Final step</p>
          <p className="text-sm font-semibold text-slate-800">Building your personalized plan</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col" style={{ height: 580 }}>
        {/* Chat header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 shrink-0">
          <Avatar initials="HC" size="sm" color="bg-gradient-to-br from-blue-500 to-indigo-600" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Health AI</p>
            <p className="text-xs text-slate-400">Reviewing your data and building your plan</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${planReady ? 'bg-emerald-500' : 'bg-green-500 animate-pulse'}`} />
            <span className={`text-xs font-medium ${planReady ? 'text-emerald-600' : 'text-green-600'}`}>
              {planReady ? 'Plan ready' : 'Active'}
            </span>
          </div>
        </div>

        <div className="flex-1 min-h-0 px-6 py-4">
          <PlanBuilderChat onComplete={() => setPlanReady(true)} />
        </div>

        <div className="px-6 pb-5 pt-3 border-t border-slate-100 shrink-0 flex items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            {planReady ? 'Your 14-month plan is locked in' : 'Skip the discussion and go straight to your plan'}
          </p>
          <button
            onClick={() => router.push('/onboarding/plan-tour')}
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity shrink-0"
          >
            {planReady ? 'Review My Plan →' : 'Skip →'}
          </button>
        </div>
      </div>
    </div>
  )
}
