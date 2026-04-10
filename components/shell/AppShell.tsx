'use client'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <TopBar />
      <main className="md:ml-60 pt-14 md:pt-16 pb-20 md:pb-6 min-h-screen">
        <div className="p-4 md:p-6">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
