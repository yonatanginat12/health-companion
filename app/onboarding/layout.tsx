import { OnboardingProvider } from '@/context/OnboardingContext'

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <OnboardingProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">H</div>
            <span className="font-bold text-slate-900">HealthPath</span>
          </div>
          <span className="text-xs text-slate-400">Demo Mode</span>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="flex items-start justify-center min-h-full pt-6 pb-10 px-4">
            {children}
          </div>
        </div>
      </div>
    </OnboardingProvider>
  )
}
